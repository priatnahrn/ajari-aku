import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
    console.log("🌱 STARTING EXERCISE SEED...");

    // 1. Create ExercisePackage TWK
    const twkPackage = await prisma.exercisePackage.create({
        data: {
            title: "Paket Latihan TWK 1",
            description: "Latihan intensif TWK untuk persiapan SKD CPNS. Fokus pada Pilar Negara dan Bahasa Indonesia.",
            category: "TWK",
            accessType: "FREE",
            duration: 30,
            totalQuestions: 30,
            passingGrade: 65,
        }
    });

    // 2. Add Dummy Questions to TWK Package
    // We'll add just 5 for demo purpose
    await prisma.question.createMany({
        data: [
            {
                exercisePackageId: twkPackage.id,
                questionText: "Sidang pertama BPUPKI membahas tentang?",
                questionType: "MULTIPLE_CHOICE",
                options: [
                    { "value": "A", "text": "Dasar Negara" },
                    { "value": "B", "text": "Konstitusi" },
                    { "value": "C", "text": "Proklamasi" },
                    { "value": "D", "text": "Kabinet" },
                    { "value": "E", "text": "Militer" }
                ],
                correctAnswer: "A",
                points: 5,
                order: 1
            },
            {
                exercisePackageId: twkPackage.id,
                questionText: "Siapa Ketua Panitia Sembilan?",
                questionType: "MULTIPLE_CHOICE",
                options: [
                    { "value": "A", "text": "Moh. Hatta" },
                    { "value": "B", "text": "A.A. Maramis" },
                    { "value": "C", "text": "Ir. Soekarno" },
                    { "value": "D", "text": "Abikoesno" },
                    { "value": "E", "text": "Agus Salim" }
                ],
                correctAnswer: "C",
                points: 5,
                order: 2
            }
        ]
    });

    console.log("✅ TWK Package Created:", twkPackage.id);

    // 3. Create ExercisePackage TIU
    const tiuPackage = await prisma.exercisePackage.create({
        data: {
            title: "Paket Latihan TIU 1",
            description: "Latihan logika, numerik, dan verbal. Tingkatkan kecepatan berhitungmu disini.",
            category: "TIU",
            accessType: "FREE",
            duration: 30,
            totalQuestions: 35,
            passingGrade: 80,
        }
    });
    console.log("✅ TIU Package Created:", tiuPackage.id);

    // 4. Create ExercisePackage TKP
    const tkpPackage = await prisma.exercisePackage.create({
        data: {
            title: "Paket Latihan TKP 1",
            description: "Tes Karakteristik Pribadi. Pilihlah jawaban yang menunjukkan integritas terbaik.",
            category: "TKP",
            accessType: "FREE",
            duration: 40,
            totalQuestions: 45,
            passingGrade: 126,
        }
    });
    console.log("✅ TKP Package Created:", tkpPackage.id);
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
