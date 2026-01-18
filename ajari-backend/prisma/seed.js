// prisma/seed.js
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting seed...");

  // ==========================================
  // 1️⃣ CREATE SUPER ADMIN
  // ==========================================
  const adminPassword = await bcrypt.hash("admin123", 10);
  const superAdmin = await prisma.user.upsert({
    where: { email: "admin@ajariaku.com" },
    update: {},
    create: {
      fullName: "Super Admin",
      email: "admin@ajariaku.com",
      password: adminPassword,
      role: "SUPER_ADMIN",
      isActive: true,
      profile: {
        create: {
          username: "superadmin",
          photoUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=admin",
          bio: "System Administrator - Full Access",
          totalXP: 9999,
          points: 9999,
          rank: "Master",
        },
      },
    },
  });
  console.log("✅ Super Admin created:", superAdmin.email);

  // ==========================================
  // 2️⃣ CREATE REGULAR ADMIN
  // ==========================================
  const contentAdminPassword = await bcrypt.hash("admin123", 10);
  const contentAdmin = await prisma.user.upsert({
    where: { email: "content@ajariaku.com" },
    update: {},
    create: {
      fullName: "Content Manager",
      email: "content@ajariaku.com",
      password: contentAdminPassword,
      role: "ADMIN",
      isActive: true,
      profile: {
        create: {
          username: "contentmanager",
          photoUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=content",
          bio: "Content Manager - Mengelola Materi & Quiz",
          totalXP: 5000,
          points: 5000,
          rank: "Expert",
        },
      },
    },
  });
  console.log("✅ Content Admin created:", contentAdmin.email);

  // ==========================================
  // 3️⃣ CREATE TEST USER
  // ==========================================
  const userPassword = await bcrypt.hash("user123", 10);
  const testUser = await prisma.user.upsert({
    where: { email: "user@ajariaku.com" },
    update: {},
    create: {
      fullName: "Test User",
      email: "user@ajariaku.com",
      password: userPassword,
      role: "USER",
      isActive: true,
      profile: {
        create: {
          username: "testuser",
          photoUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=user",
          bio: "Saya sedang belajar untuk CPNS 2025",
          education: "S1 Teknik Informatika",
          examTarget: "CPNS 2025",
          gender: "MALE",
          totalXP: 150,
          points: 150,
          streak: 3,
          rank: "Pemula",
        },
      },
    },
  });
  console.log("✅ Test User created:", testUser.email);

  // ==========================================
  // 4️⃣ CREATE MATERI TWK
  // ==========================================
  const twk = await prisma.materi.upsert({
    where: { slug: "twk" },
    update: {},
    create: {
      title: "Tes Wawasan Kebangsaan (TWK)",
      slug: "twk",
      description:
        "Pelajari materi TWK untuk mengasah pemahamanmu tentang nilai-nilai kebangsaan, Pancasila, UUD 1945, Bhinneka Tunggal Ika, dan NKRI.",
      icon: "BookOpen",
      color: "#279DDC",
      accessType: "FREE",
      totalXP: 250,
      order: 1,
      isActive: true,
    },
  });
  console.log("✅ Materi TWK created");

  // ==========================================
  // 5️⃣ CREATE CHAPTER: PANCASILA
  // ==========================================
  const pancasilaChapter = await prisma.chapter.create({
    data: {
      materiId: twk.id,
      title: "Pancasila",
      slug: "pancasila",
      description:
        "Mengenal nilai-nilai dasar dan penerapan Pancasila dalam kehidupan berbangsa dan bernegara.",
      icon: "BookOpen",
      color: "#E8F5FF",
      order: 1,
      isActive: true,
    },
  });
  console.log("✅ Chapter Pancasila created");

  // Materials untuk Pancasila
  await prisma.material.createMany({
    data: [
      {
        chapterId: pancasilaChapter.id,
        title: "Pengertian Pancasila",
        content: `
          <h2>Pengertian Pancasila</h2>
          <p>Pancasila adalah dasar negara Republik Indonesia yang terdiri dari lima sila. Pancasila menjadi ideologi bangsa dan pandangan hidup yang mengatur kehidupan bermasyarakat, berbangsa, dan bernegara.</p>
          
          <h3>Lima Sila Pancasila:</h3>
          <ol>
            <li>Ketuhanan Yang Maha Esa</li>
            <li>Kemanusiaan yang Adil dan Beradab</li>
            <li>Persatuan Indonesia</li>
            <li>Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan</li>
            <li>Keadilan Sosial bagi Seluruh Rakyat Indonesia</li>
          </ol>
          
          <p><strong>Pancasila</strong> disahkan pada tanggal 18 Agustus 1945 bersamaan dengan pengesahan UUD 1945.</p>
        `,
        type: "TEXT",
        order: 1,
        duration: 15,
        xpReward: 10,
        isActive: true,
      },
      {
        chapterId: pancasilaChapter.id,
        title: "Sejarah Lahirnya Pancasila",
        content: `
          <h2>Sejarah Lahirnya Pancasila</h2>
          <p>Pancasila pertama kali diperkenalkan oleh Ir. Soekarno dalam sidang BPUPKI pada tanggal 1 Juni 1945. Tanggal tersebut kemudian diperingati sebagai Hari Lahir Pancasila.</p>
          
          <h3>Proses Pembentukan:</h3>
          <ul>
            <li><strong>29 Mei 1945:</strong> BPUPKI bersidang pertama kali</li>
            <li><strong>1 Juni 1945:</strong> Soekarno menyampaikan konsep Pancasila</li>
            <li><strong>22 Juni 1945:</strong> Pembentukan Panitia Sembilan dan Piagam Jakarta</li>
            <li><strong>18 Agustus 1945:</strong> Pengesahan Pancasila sebagai dasar negara</li>
          </ul>
        `,
        type: "TEXT",
        order: 2,
        duration: 20,
        xpReward: 15,
        isActive: true,
      },
      {
        chapterId: pancasilaChapter.id,
        title: "Nilai-Nilai Pancasila",
        content: `
          <h2>Nilai-Nilai dalam Pancasila</h2>
          <p>Pancasila memiliki tiga tingkatan nilai:</p>
          
          <h3>1. Nilai Dasar</h3>
          <p>Nilai yang bersifat universal dan tidak berubah. Kelima sila Pancasila merupakan nilai dasar.</p>
          
          <h3>2. Nilai Instrumental</h3>
          <p>Nilai yang dijabarkan dalam peraturan perundang-undangan, seperti UUD 1945, UU, Perpres, dll.</p>
          
          <h3>3. Nilai Praksis</h3>
          <p>Nilai yang dipraktikkan dalam kehidupan sehari-hari oleh masyarakat Indonesia.</p>
        `,
        type: "TEXT",
        order: 3,
        duration: 12,
        xpReward: 12,
        isActive: true,
      },
    ],
  });
  console.log("✅ Materials for Pancasila created");

  // Quiz Pancasila
  const pancasilaQuiz = await prisma.quiz.create({
    data: {
      chapterId: pancasilaChapter.id,
      title: "Quiz Pancasila",
      description: "Uji pemahamanmu tentang Pancasila",
      passingScore: 70,
      timeLimitMinutes: 15,
      xpReward: 50,
      isActive: true,
    },
  });

  await prisma.question.createMany({
    data: [
      {
        quizId: pancasilaQuiz.id,
        questionText: "Pancasila terdiri dari berapa sila?",
        questionType: "MULTIPLE_CHOICE",
        options: [
          { value: "A", text: "3 sila" },
          { value: "B", text: "4 sila" },
          { value: "C", text: "5 sila" },
          { value: "D", text: "6 sila" },
        ],
        correctAnswer: "C",
        explanation:
          "Pancasila terdiri dari 5 sila yang menjadi dasar negara Indonesia.",
        points: 20,
        order: 1,
      },
      {
        quizId: pancasilaQuiz.id,
        questionText: "Siapa yang pertama kali mengemukakan konsep Pancasila?",
        questionType: "MULTIPLE_CHOICE",
        options: [
          { value: "A", text: "Ir. Soekarno" },
          { value: "B", text: "Mohammad Hatta" },
          { value: "C", text: "Soepomo" },
          { value: "D", text: "Ki Hajar Dewantara" },
        ],
        correctAnswer: "A",
        explanation:
          "Ir. Soekarno pertama kali mengemukakan konsep Pancasila pada 1 Juni 1945.",
        points: 20,
        order: 2,
      },
      {
        quizId: pancasilaQuiz.id,
        questionText: "Kapan Hari Lahir Pancasila diperingati?",
        questionType: "MULTIPLE_CHOICE",
        options: [
          { value: "A", text: "17 Agustus" },
          { value: "B", text: "1 Juni" },
          { value: "C", text: "18 Agustus" },
          { value: "D", text: "22 Juni" },
        ],
        correctAnswer: "B",
        explanation: "Hari Lahir Pancasila diperingati setiap tanggal 1 Juni.",
        points: 20,
        order: 3,
      },
      {
        quizId: pancasilaQuiz.id,
        questionText: 'Sila pertama Pancasila adalah "Ketuhanan Yang Maha Esa"',
        questionType: "TRUE_FALSE",
        options: [
          { value: "true", text: "Benar" },
          { value: "false", text: "Salah" },
        ],
        correctAnswer: "true",
        explanation: "Sila pertama Pancasila memang Ketuhanan Yang Maha Esa.",
        points: 20,
        order: 4,
      },
      {
        quizId: pancasilaQuiz.id,
        questionText: 'Apa makna dari sila "Keadilan Sosial"?',
        questionType: "MULTIPLE_CHOICE",
        options: [
          { value: "A", text: "Semua orang mendapat hak yang sama" },
          {
            value: "B",
            text: "Kesejahteraan merata bagi seluruh rakyat Indonesia",
          },
          { value: "C", text: "Bebas melakukan apa saja" },
          { value: "D", text: "Tidak ada kemiskinan" },
        ],
        correctAnswer: "B",
        explanation:
          "Keadilan Sosial berarti kesejahteraan yang merata untuk seluruh rakyat Indonesia.",
        points: 20,
        order: 5,
      },
    ],
  });
  console.log("✅ Quiz Pancasila created with 5 questions");

  // ==========================================
  // 6️⃣ CREATE CHAPTER: UUD 1945
  // ==========================================
  const uud1945Chapter = await prisma.chapter.create({
    data: {
      materiId: twk.id,
      title: "Undang-Undang Dasar 1945",
      slug: "uud-1945",
      description:
        "Pembahasan seputar sejarah, perubahan, dan pasal-pasal penting dalam UUD 1945.",
      icon: "FaBalanceScale",
      color: "#ECFDF5",
      order: 2,
      isActive: true,
    },
  });
  console.log("✅ Chapter UUD 1945 created");

  await prisma.material.createMany({
    data: [
      {
        chapterId: uud1945Chapter.id,
        title: "Pengertian UUD 1945",
        content: `
          <h2>Undang-Undang Dasar 1945</h2>
          <p>UUD 1945 adalah konstitusi atau hukum dasar tertulis negara Indonesia yang disahkan pada tanggal 18 Agustus 1945.</p>
          
          <h3>Struktur UUD 1945:</h3>
          <ul>
            <li>Pembukaan (4 alinea)</li>
            <li>Batang Tubuh (21 Bab, 73 Pasal)</li>
            <li>Aturan Peralihan</li>
            <li>Aturan Tambahan</li>
          </ul>
        `,
        type: "TEXT",
        order: 1,
        duration: 18,
        xpReward: 12,
        isActive: true,
      },
      {
        chapterId: uud1945Chapter.id,
        title: "Amandemen UUD 1945",
        content: `
          <h2>Perubahan (Amandemen) UUD 1945</h2>
          <p>UUD 1945 telah mengalami 4 kali perubahan sejak era reformasi:</p>
          
          <ul>
            <li><strong>Amandemen I (1999):</strong> 9 pasal</li>
            <li><strong>Amandemen II (2000):</strong> 25 pasal</li>
            <li><strong>Amandemen III (2001):</strong> 23 pasal</li>
            <li><strong>Amandemen IV (2002):</strong> 16 pasal</li>
          </ul>
          
          <p>Total ada 73 pasal setelah amandemen.</p>
        `,
        type: "TEXT",
        order: 2,
        duration: 20,
        xpReward: 15,
        isActive: true,
      },
    ],
  });
  console.log("✅ Materials for UUD 1945 created");

  // ==========================================
  // 7️⃣ CREATE BADGES
  // ==========================================
  await prisma.badge.createMany({
    data: [
      {
        name: "Pemula",
        description: "Menyelesaikan materi pertama",
        icon: "🌱",
        color: "#22C55E",
        requirement: 1,
        type: "material",
      },
      {
        name: "Rajin Belajar",
        description: "Streak 7 hari berturut-turut",
        icon: "🔥",
        color: "#EF4444",
        requirement: 7,
        type: "streak",
      },
      {
        name: "Master Quiz",
        description: "Menyelesaikan 10 quiz dengan nilai minimal 80",
        icon: "🎓",
        color: "#3B82F6",
        requirement: 10,
        type: "quiz",
      },
      {
        name: "XP Hunter",
        description: "Mengumpulkan 500 XP",
        icon: "⭐",
        color: "#F59E0B",
        requirement: 500,
        type: "xp",
      },
      {
        name: "Marathon Learner",
        description: "Streak 30 hari",
        icon: "🏃",
        color: "#8B5CF6",
        requirement: 30,
        type: "streak",
      },
    ],
  });
  console.log("✅ Badges created");

  // ==========================================
  // 8️⃣ CREATE EXERCISE PACKAGES (Latihan Soal)
  // ==========================================
  const twkCategory = "TWK"; // ExerciseCategory enum

  const twkPackage1 = await prisma.exercisePackage.create({
    data: {
      title: "Paket Latihan TWK 1",
      description: "Latihan intensif TWK untuk persiapan SKD CPNS. Fokus pada Pilar Negara dan Bahasa Indonesia.",
      category: "TWK", // Enum value based on schema, assuming mapped to string or enum
      accessType: "FREE",
      duration: 30,
      totalQuestions: 30,
      passingGrade: 65,
      isActive: true,
    }
  });
  console.log("✅ Paket Latihan TWK 1 created");

  const exerciseQuestions = [];
  for (let i = 1; i <= 30; i++) {
    exerciseQuestions.push({
      exercisePackageId: twkPackage1.id,
      questionText: `Contoh Soal TWK Nomor ${i}. Sidang pertama BPUPKI membahas tentang apa? (Soal Dummy)`,
      questionType: "MULTIPLE_CHOICE",
      options: [
        { value: "A", text: "Dasar Negara" },
        { value: "B", text: "Konstitusi" },
        { value: "C", text: "Proklamasi" },
        { value: "D", text: "Kabinet" },
        { value: "E", text: "Militer" }
      ],
      correctAnswer: "A",
      explanation: "Pembahasan untuk soal ini adalah mengenai Dasar Negara yang dibahas pada sidang pertama BPUPKI.",
      points: 5,
      order: i,
    });
  }

  await prisma.question.createMany({
    data: exerciseQuestions
  });
  console.log("✅ 30 Questions for Paket TWK 1 created");

  console.log("");
  console.log("🎉 ========================================");
  console.log("✅ SEED COMPLETED SUCCESSFULLY!");
  console.log("========================================");
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
