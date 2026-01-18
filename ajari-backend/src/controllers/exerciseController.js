import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export const getPackages = async (req, res) => {
    try {
        const { category, limit, type, parentId } = req.query;

        const where = {};
        if (category) where.category = category;
        if (type) where.packageType = type;

        // Default: Only show parents (items with no parent), unless parentId is specified
        if (parentId) {
            where.parentPackageId = parentId;
        } else {
            where.parentPackageId = null;
        }

        const userId = req.user.id;

        const packages = await prisma.exercisePackage.findMany({
            where: {
                isActive: true,
                ...where
            },
            include: {
                attempts: {
                    where: { userId },
                    orderBy: { score: 'desc' },
                    take: 1
                },
                subPackages: true, // Include children info
                _count: {
                    select: { questions: true, subPackages: true }
                }
            },
            take: limit ? parseInt(limit) : undefined,
            orderBy: {
                createdAt: 'desc'
            }
        });

        res.json(packages);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Failed to fetch exercise packages" });
    }
};

export const createPackage = async (req, res) => {
    try {
        const { title, category, description, passingGrade, QUESTIONS, subPackages, packageType } = req.body;
        // Note: QUESTIONS is handled if it's a single package. 
        // If it's a bundle, we check subPackages.

        const questionsData = req.body.questions || [];

        // Prepare Sub-packages data if any
        let subPackagesCreate = undefined;
        if (subPackages && subPackages.length > 0) {
            subPackagesCreate = {
                create: subPackages.map(sub => ({
                    title: sub.title,
                    category: sub.category, // Can vary per sub-test
                    description: sub.description,
                    passingGrade: parseInt(sub.passingGrade) || 65,
                    isActive: true,
                    packageType: packageType, // Inherit type usually
                    questions: {
                        create: (sub.questions || []).map((q, index) => ({
                            questionText: q.questionText,
                            questionType: q.questionType || 'EXACT',
                            options: q.options || [],
                            correctAnswer: q.correctAnswer,
                            explanation: q.explanation,
                            points: parseInt(q.points) || 5,
                            order: index + 1
                        }))
                    }
                }))
            };
        }

        // Create Package
        const pkg = await prisma.exercisePackage.create({
            data: {
                title,
                category,
                description,
                passingGrade: parseInt(passingGrade),
                isActive: true,
                packageType: packageType || "EXERCISE",

                // If it has subPackages, create them
                subPackages: subPackagesCreate,

                // If it has direct questions (Single mode)
                questions: {
                    create: questionsData.map((q, index) => ({
                        questionText: q.questionText,
                        questionType: q.questionType || 'EXACT',
                        options: q.options || [],
                        correctAnswer: q.correctAnswer,
                        explanation: q.explanation,
                        points: parseInt(q.points) || 5,
                        order: index + 1
                    }))
                }
            },
            include: {
                questions: true,
                subPackages: {
                    include: { questions: true }
                }
            }
        });

        // Update counts (Optional/Optimization)
        // If bundle, totalQuestions = sum of subs? Or stored on subs?
        // Let's rely on dynamic calculation for now or update if needed.

        res.status(201).json(pkg);
    } catch (error) {
        console.error("Create Package Error:", error);
        res.status(500).json({ error: "Failed to create package" });
    }
};

export const updatePackage = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, category, description, passingGrade, isActive, packageType } = req.body;

        // Note: Updating sub-packages structure is complex (add/remove/update).
        // For MVP, we might limit deep updates or require re-creation logic if we want to be safe.
        // Or users update sub-packages individually if we expose them.

        const pkg = await prisma.exercisePackage.update({
            where: { id },
            data: {
                title,
                category,
                description,
                passingGrade: parseInt(passingGrade),
                isActive: isActive !== undefined ? isActive : undefined,
                packageType: packageType
            }
        });

        res.json(pkg);
    } catch (error) {
        console.error("Update Package Error:", error);
        res.status(500).json({ error: "Failed to update package" });
    }
};

// ... (deletePackage, getHistory, getAttemptById existing)

export const deletePackage = async (req, res) => {
    try {
        const { id } = req.params;
        await prisma.exercisePackage.delete({
            where: { id }
        });
        res.json({ message: "Package deleted successfully" });
    } catch (error) {
        console.error("Delete Package Error:", error);
        res.status(500).json({ error: "Failed to delete package" });
    }
};

export const getHistory = async (req, res) => {
    try {
        const userId = req.user.id;
        const history = await prisma.exerciseAttempt.findMany({
            where: { userId },
            include: {
                package: {
                    select: {
                        title: true,
                        category: true,
                        passingGrade: true
                    }
                }
            },
            orderBy: {
                completedAt: 'desc'
            }
        });
        res.json(history);
    } catch (error) {
        console.error("Get History Error:", error);
        res.status(500).json({ error: "Failed to fetch history" });
    }
};

export const getAttemptById = async (req, res) => {
    try {
        const { id } = req.params;
        const attempt = await prisma.exerciseAttempt.findUnique({
            where: { id },
            include: {
                package: true // Include package info for context
            }
        });

        if (!attempt) {
            return res.status(404).json({ error: "Attempt not found" });
        }

        // Also ensure detailResults are available or reconstructed
        // The attempt.answers field is a JSON blob, so we might need to parse it if Prisma doesn't auto-parse?
        // Prisma JSON fields are auto-parsed.

        // We'll pass it as is.
        // We also want to include explanations if "Review" mode needs them?
        // The attempt.answers JSON already contains 'explanation' based on submitExercise logic.

        // Re-construct detailResults logic if needed? 
        // submitExercise saves: { questionId, userAnswer, isCorrect, correctAnswer, explanation } in `answers` JSON.
        // So frontend can just map `attempt.answers`.

        // Let's create a cleaner structure for frontend if needed, triggering `detailResults` property.
        const detailResults = attempt.answers;

        res.json({
            ...attempt,
            detailResults
        });

    } catch (error) {
        console.error("Get Attempt Error:", error);
        res.status(500).json({ error: "Failed to fetch attempt details" });
    }
};



export const getPackageById = async (req, res) => {
    try {
        const { id } = req.params;
        // Check if user is admin to decide visibility of answers
        const isAdmin = req.user.role === 'ADMIN' || req.user.role === 'SUPER_ADMIN';

        const pkg = await prisma.exercisePackage.findUnique({
            where: { id },
            include: {
                // Include questions for Single mode
                questions: {
                    select: {
                        id: true,
                        questionText: true,
                        questionType: true,
                        options: true,
                        points: true,
                        order: true,
                        // Conditionally include correctAnswer and explanation
                        correctAnswer: isAdmin,
                        explanation: isAdmin
                    },
                    orderBy: {
                        order: 'asc'
                    }
                },
                // Include sub-packages for Bundle mode
                subPackages: {
                    include: {
                        questions: {
                            select: {
                                id: true,
                                questionText: true,
                                questionType: true,
                                options: true,
                                points: true,
                                order: true,
                                correctAnswer: isAdmin,
                                explanation: isAdmin
                            },
                            orderBy: { order: 'asc' }
                        }
                    }
                }
            }
        });

        if (!pkg) {
            return res.status(404).json({ error: "Package not found" });
        }

        res.json(pkg);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Failed to fetch package details" });
    }
};

export const submitExercise = async (req, res) => {
    try {
        const { id } = req.params; // Package ID
        const { answers } = req.body; // { questionId: "answer", ... }
        const userId = req.user.id; // From authMiddleware

        // 1. Fetch package with correct answers
        const pkg = await prisma.exercisePackage.findUnique({
            where: { id },
            include: {
                questions: true
            }
        });

        if (!pkg) {
            return res.status(404).json({ error: "Package not found" });
        }

        // 2. Calculate Score
        let totalScore = 0;
        let correctCount = 0;
        const processedAnswers = [];

        pkg.questions.forEach((q) => {
            const userAnswer = answers[q.id];
            const isCorrect = userAnswer === q.correctAnswer;

            if (isCorrect) {
                totalScore += q.points;
                correctCount++;
            }

            processedAnswers.push({
                questionId: q.id,
                userAnswer: userAnswer || null,
                isCorrect,
                correctAnswer: q.correctAnswer, // Store for review later
                explanation: q.explanation
            });
        });

        const isPassed = totalScore >= pkg.passingGrade;

        // 3. Save Attempt
        const attempt = await prisma.exerciseAttempt.create({
            data: {
                userId,
                packageId: id,
                score: totalScore,
                answers: processedAnswers,
                isPassed,
                timeSpentSeconds: req.body.timeSpent || 0, // 🆕
                completedAt: new Date()
            }
        });

        // Create review data for frontend
        const detailResults = pkg.questions.map((q, idx) => {
            const userAnswer = answers[q.id];
            const isCorrect = userAnswer === q.correctAnswer;
            return {
                id: q.id,
                questionText: q.questionText,
                options: q.options,
                userAnswer: userAnswer || null,
                correctAnswer: q.correctAnswer,
                explanation: q.explanation,
                isCorrect
            };
        });

        res.json({
            message: "Exercise submitted successfully",
            score: totalScore,
            isPassed,
            correctCount,
            totalQuestions: pkg.questions.length,
            attemptId: attempt.id,
            packageId: id, // 🆕 Include package ID for navigation
            detailResults // 🆕 Include for immediate review
        });

    } catch (error) {
        console.error("Submit Error:", error);
        res.status(500).json({ error: "Failed to submit exercise" });
    }
};
