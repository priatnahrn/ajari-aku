// controllers/adminController.js
import prisma from "../config/prismaClient.js";

// ==========================================
// 📚 MATERI MANAGEMENT
// ==========================================

/**
 * @route   GET /api/admin/materi
 * @desc    Get all materi (with chapters count)
 * @access  Admin
 */
export const getAllMateri = async (req, res) => {
  try {
    const materi = await prisma.materi.findMany({
      include: {
        _count: {
          select: { chapters: true },
        },
      },
      orderBy: { order: "asc" },
    });

    return res.status(200).json({
      status: "success",
      data: materi,
    });
  } catch (error) {
    console.error("❌ Error get materi:", error);
    return res.status(500).json({
      status: "error",
      message: "Gagal mengambil data materi",
    });
  }
};

/**
 * @route   POST /api/admin/materi
 * @desc    Create new materi
 * @access  Admin
 */
export const createMateri = async (req, res) => {
  try {
    const { title, slug, description, icon, color, accessType, totalXP, order } = req.body;

    // Validasi
    if (!title || !slug) {
      return res.status(400).json({
        status: "error",
        message: "Title dan slug wajib diisi",
      });
    }

    // Cek slug sudah ada atau belum
    const existing = await prisma.materi.findUnique({ where: { slug } });
    if (existing) {
      return res.status(400).json({
        status: "error",
        message: "Slug sudah digunakan",
      });
    }

    const materi = await prisma.materi.create({
      data: {
        title,
        slug,
        description: description || "",
        icon: icon || "BookOpen",
        color: color || "#279DDC",
        accessType: accessType || "FREE",
        totalXP: totalXP || 0,
        order: order || 0,
      },
    });

    // Log admin action
    await prisma.adminLog.create({
      data: {
        adminId: req.user.id,
        action: "create",
        targetType: "Materi",
        targetId: materi.id,
        changes: { title, slug },
      },
    });

    return res.status(201).json({
      status: "success",
      message: "Materi berhasil dibuat",
      data: materi,
    });
  } catch (error) {
    console.error("❌ Error create materi:", error);
    return res.status(500).json({
      status: "error",
      message: "Gagal membuat materi",
      detail: error.message,
    });
  }
};

/**
 * @route   PUT /api/admin/materi/:id
 * @desc    Update materi
 * @access  Admin
 */
export const updateMateri = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, slug, description, icon, color, accessType, totalXP, order, isActive } = req.body;

    const materi = await prisma.materi.update({
      where: { id },
      data: {
        ...(title && { title }),
        ...(slug && { slug }),
        ...(description && { description }),
        ...(icon && { icon }),
        ...(color && { color }),
        ...(accessType && { accessType }),
        ...(totalXP !== undefined && { totalXP }),
        ...(order !== undefined && { order }),
        ...(isActive !== undefined && { isActive }),
      },
    });

    // Log admin action
    await prisma.adminLog.create({
      data: {
        adminId: req.user.id,
        action: "update",
        targetType: "Materi",
        targetId: id,
        changes: req.body,
      },
    });

    return res.status(200).json({
      status: "success",
      message: "Materi berhasil diupdate",
      data: materi,
    });
  } catch (error) {
    console.error("❌ Error update materi:", error);
    return res.status(500).json({
      status: "error",
      message: "Gagal update materi",
    });
  }
};

/**
 * @route   DELETE /api/admin/materi/:id
 * @desc    Delete materi
 * @access  Super Admin
 */
export const deleteMateri = async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.materi.delete({ where: { id } });

    // Log admin action
    await prisma.adminLog.create({
      data: {
        adminId: req.user.id,
        action: "delete",
        targetType: "Materi",
        targetId: id,
      },
    });

    return res.status(200).json({
      status: "success",
      message: "Materi berhasil dihapus",
    });
  } catch (error) {
    console.error("❌ Error delete materi:", error);
    return res.status(500).json({
      status: "error",
      message: "Gagal menghapus materi",
    });
  }
};

// ==========================================
// 📖 CHAPTER MANAGEMENT
// ==========================================

/**
 * @route   GET /api/admin/chapters/:materiId
 * @desc    Get all chapters by materi
 * @access  Admin
 */
export const getChaptersByMateri = async (req, res) => {
  try {
    const { materiId } = req.params;

    const chapters = await prisma.chapter.findMany({
      where: { materiId },
      include: {
        _count: {
          select: { materials: true, quizzes: true },
        },
      },
      orderBy: { order: "asc" },
    });

    return res.status(200).json({
      status: "success",
      data: chapters,
    });
  } catch (error) {
    console.error("❌ Error get chapters:", error);
    return res.status(500).json({
      status: "error",
      message: "Gagal mengambil data chapter",
    });
  }
};

/**
 * @route   POST /api/admin/chapters
 * @desc    Create new chapter
 * @access  Admin
 */
export const createChapter = async (req, res) => {
  try {
    const { materiId, title, slug, description, icon, color, order } = req.body;

    if (!materiId || !title || !slug) {
      return res.status(400).json({
        status: "error",
        message: "materiId, title, dan slug wajib diisi",
      });
    }

    const chapter = await prisma.chapter.create({
      data: {
        materiId,
        title,
        slug,
        description: description || "",
        icon: icon || "BookOpen",
        color: color || "#E8F5FF",
        order: order || 0,
      },
    });

    // Log admin action
    await prisma.adminLog.create({
      data: {
        adminId: req.user.id,
        action: "create",
        targetType: "Chapter",
        targetId: chapter.id,
        changes: { materiId, title, slug },
      },
    });

    return res.status(201).json({
      status: "success",
      message: "Chapter berhasil dibuat",
      data: chapter,
    });
  } catch (error) {
    console.error("❌ Error create chapter:", error);
    return res.status(500).json({
      status: "error",
      message: "Gagal membuat chapter",
      detail: error.message,
    });
  }
};

/**
 * @route   PUT /api/admin/chapters/:id
 * @desc    Update chapter
 * @access  Admin
 */
export const updateChapter = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const chapter = await prisma.chapter.update({
      where: { id },
      data: updateData,
    });

    // Log admin action
    await prisma.adminLog.create({
      data: {
        adminId: req.user.id,
        action: "update",
        targetType: "Chapter",
        targetId: id,
        changes: updateData,
      },
    });

    return res.status(200).json({
      status: "success",
      message: "Chapter berhasil diupdate",
      data: chapter,
    });
  } catch (error) {
    console.error("❌ Error update chapter:", error);
    return res.status(500).json({
      status: "error",
      message: "Gagal update chapter",
    });
  }
};

/**
 * @route   DELETE /api/admin/chapters/:id
 * @desc    Delete chapter
 * @access  Admin
 */
export const deleteChapter = async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.chapter.delete({ where: { id } });

    await prisma.adminLog.create({
      data: {
        adminId: req.user.id,
        action: "delete",
        targetType: "Chapter",
        targetId: id,
      },
    });

    return res.status(200).json({
      status: "success",
      message: "Chapter berhasil dihapus",
    });
  } catch (error) {
    console.error("❌ Error delete chapter:", error);
    return res.status(500).json({
      status: "error",
      message: "Gagal menghapus chapter",
    });
  }
};

// ==========================================
// 📝 MATERIAL MANAGEMENT
// ==========================================

/**
 * @route   GET /api/admin/materials/:chapterId
 * @desc    Get all materials by chapter
 * @access  Admin
 */
export const getMaterialsByChapter = async (req, res) => {
  try {
    const { chapterId } = req.params;

    const materials = await prisma.material.findMany({
      where: { chapterId },
      orderBy: { order: "asc" },
    });

    return res.status(200).json({
      status: "success",
      data: materials,
    });
  } catch (error) {
    console.error("❌ Error get materials:", error);
    return res.status(500).json({
      status: "error",
      message: "Gagal mengambil data material",
    });
  }
};

/**
 * @route   POST /api/admin/materials
 * @desc    Create new material
 * @access  Admin
 */
export const createMaterial = async (req, res) => {
  try {
    const { chapterId, title, content, type, videoUrl, imageUrl, pdfUrl, order, duration, xpReward } = req.body;

    if (!chapterId || !title || !content) {
      return res.status(400).json({
        status: "error",
        message: "chapterId, title, dan content wajib diisi",
      });
    }

    const material = await prisma.material.create({
      data: {
        chapterId,
        title,
        content,
        type: type || "TEXT",
        videoUrl,
        imageUrl,
        pdfUrl,
        order: order || 0,
        duration: duration || 0,
        xpReward: xpReward || 10,
      },
    });

    await prisma.adminLog.create({
      data: {
        adminId: req.user.id,
        action: "create",
        targetType: "Material",
        targetId: material.id,
        changes: { chapterId, title, type },
      },
    });

    return res.status(201).json({
      status: "success",
      message: "Material berhasil dibuat",
      data: material,
    });
  } catch (error) {
    console.error("❌ Error create material:", error);
    return res.status(500).json({
      status: "error",
      message: "Gagal membuat material",
      detail: error.message,
    });
  }
};

/**
 * @route   PUT /api/admin/materials/:id
 * @desc    Update material
 * @access  Admin
 */
export const updateMaterial = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const material = await prisma.material.update({
      where: { id },
      data: updateData,
    });

    await prisma.adminLog.create({
      data: {
        adminId: req.user.id,
        action: "update",
        targetType: "Material",
        targetId: id,
        changes: updateData,
      },
    });

    return res.status(200).json({
      status: "success",
      message: "Material berhasil diupdate",
      data: material,
    });
  } catch (error) {
    console.error("❌ Error update material:", error);
    return res.status(500).json({
      status: "error",
      message: "Gagal update material",
    });
  }
};

/**
 * @route   DELETE /api/admin/materials/:id
 * @desc    Delete material
 * @access  Admin
 */
export const deleteMaterial = async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.material.delete({ where: { id } });

    await prisma.adminLog.create({
      data: {
        adminId: req.user.id,
        action: "delete",
        targetType: "Material",
        targetId: id,
      },
    });

    return res.status(200).json({
      status: "success",
      message: "Material berhasil dihapus",
    });
  } catch (error) {
    console.error("❌ Error delete material:", error);
    return res.status(500).json({
      status: "error",
      message: "Gagal menghapus material",
    });
  }
};

// ==========================================
// 🎯 QUIZ MANAGEMENT
// ==========================================

/**
 * @route   GET /api/admin/quizzes/:chapterId
 * @desc    Get all quizzes by chapter
 * @access  Admin
 */
export const getQuizzesByChapter = async (req, res) => {
  try {
    const { chapterId } = req.params;

    const quizzes = await prisma.quiz.findMany({
      where: { chapterId },
      include: {
        _count: {
          select: { questions: true, attempts: true },
        },
      },
    });

    return res.status(200).json({
      status: "success",
      data: quizzes,
    });
  } catch (error) {
    console.error("❌ Error get quizzes:", error);
    return res.status(500).json({
      status: "error",
      message: "Gagal mengambil data quiz",
    });
  }
};

/**
 * @route   POST /api/admin/quizzes
 * @desc    Create new quiz
 * @access  Admin
 */
export const createQuiz = async (req, res) => {
  try {
    const { chapterId, title, description, passingScore, timeLimitMinutes, xpReward } = req.body;

    if (!chapterId || !title) {
      return res.status(400).json({
        status: "error",
        message: "chapterId dan title wajib diisi",
      });
    }

    const quiz = await prisma.quiz.create({
      data: {
        chapterId,
        title,
        description,
        passingScore: passingScore || 70,
        timeLimitMinutes,
        xpReward: xpReward || 50,
      },
    });

    await prisma.adminLog.create({
      data: {
        adminId: req.user.id,
        action: "create",
        targetType: "Quiz",
        targetId: quiz.id,
        changes: { chapterId, title },
      },
    });

    return res.status(201).json({
      status: "success",
      message: "Quiz berhasil dibuat",
      data: quiz,
    });
  } catch (error) {
    console.error("❌ Error create quiz:", error);
    return res.status(500).json({
      status: "error",
      message: "Gagal membuat quiz",
      detail: error.message,
    });
  }
};

/**
 * @route   POST /api/admin/questions
 * @desc    Add question to quiz
 * @access  Admin
 */
export const createQuestion = async (req, res) => {
  try {
    const { quizId, questionText, questionType, options, correctAnswer, explanation, points, order } = req.body;

    if (!quizId || !questionText || !correctAnswer) {
      return res.status(400).json({
        status: "error",
        message: "quizId, questionText, dan correctAnswer wajib diisi",
      });
    }

    const question = await prisma.question.create({
      data: {
        quizId,
        questionText,
        questionType: questionType || "MULTIPLE_CHOICE",
        options: options || [],
        correctAnswer,
        explanation,
        points: points || 10,
        order: order || 0,
      },
    });

    return res.status(201).json({
      status: "success",
      message: "Soal berhasil ditambahkan",
      data: question,
    });
  } catch (error) {
    console.error("❌ Error create question:", error);
    return res.status(500).json({
      status: "error",
      message: "Gagal menambahkan soal",
      detail: error.message,
    });
  }
};

/**
 * @route   GET /api/admin/analytics/overview
 * @desc    Get dashboard analytics
 * @access  Admin
 */
export const getAnalytics = async (req, res) => {
  try {
    const [totalUsers, totalMateri, totalChapters, totalQuizzes, totalAttempts] = await Promise.all([
      prisma.user.count({ where: { role: "USER" } }),
      prisma.materi.count(),
      prisma.chapter.count(),
      prisma.quiz.count(),
      prisma.quizAttempt.count(),
    ]);

    return res.status(200).json({
      status: "success",
      data: {
        totalUsers,
        totalMateri,
        totalChapters,
        totalQuizzes,
        totalAttempts,
      },
    });
  } catch (error) {
    console.error("❌ Error get analytics:", error);
    return res.status(500).json({
      status: "error",
      message: "Gagal mengambil analytics",
    });
  }
};