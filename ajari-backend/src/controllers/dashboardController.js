// controllers/dashboardController.js
import prisma from "../config/prismaClient.js";

/**
 * @route   GET /api/dashboard
 * @desc    Get dashboard data untuk user (role-based)
 * @access  Private (USER, ADMIN, SUPER_ADMIN)
 */
export const getDashboardData = async (req, res) => {
  try {
    const userId = req.user.id;
    const userRole = req.user.role;

    // Get user data dengan relasi lengkap
    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: {
        profile: true,
        _count: {
          select: {
            progress: {
              where: { isCompleted: true },
            },
            quizAttempts: {
              where: { isPassed: true },
            },
            badges: true,
          },
        },
      },
    });

    if (!user) {
      return res.status(404).json({
        status: "error",
        message: "User tidak ditemukan",
      });
    }

    // ==========================================
    // 📊 STATS UNTUK USER
    // ==========================================
    const stats = {
      // XP & Points
      totalXP: user.profile?.totalXP || 0,
      points: user.profile?.points || 0,
      
      // Progress
      completedMaterials: user._count.progress,
      totalQuizzes: user._count.quizAttempts,
      
      // Gamification
      streak: user.profile?.streak || 0,
      rank: user.profile?.rank || "Pemula",
      totalBadges: user._count.badges,
      
      // Profile completeness (persentase)
      profileCompleteness: calculateProfileCompleteness(user.profile),
    };

    // ==========================================
    // 📚 RECENT PROGRESS (5 terakhir)
    // ==========================================
    const recentProgress = await prisma.userProgress.findMany({
      where: {
        userId,
        isCompleted: true,
      },
      include: {
        materi: {
          select: { title: true, slug: true, icon: true, color: true },
        },
        chapter: {
          select: { title: true, slug: true },
        },
        material: {
          select: { title: true },
        },
      },
      orderBy: { completionDate: "desc" },
      take: 5,
    });

    // ==========================================
    // 🏆 BADGES (earned + available)
    // ==========================================
    const earnedBadges = await prisma.userBadge.findMany({
      where: { userId },
      include: {
        badge: true,
      },
      orderBy: { earnedAt: "desc" },
    });

    const allBadges = await prisma.badge.findMany({
      orderBy: { requirement: "asc" },
    });

    const badgeProgress = allBadges.map((badge) => {
      const isEarned = earnedBadges.some((ub) => ub.badgeId === badge.id);
      let currentProgress = 0;

      // Hitung progress untuk badge yang belum didapat
      if (!isEarned) {
        switch (badge.type) {
          case "xp":
            currentProgress = user.profile?.totalXP || 0;
            break;
          case "streak":
            currentProgress = user.profile?.streak || 0;
            break;
          case "material":
            currentProgress = user._count.progress;
            break;
          case "quiz":
            currentProgress = user._count.quizAttempts;
            break;
        }
      }

      return {
        ...badge,
        isEarned,
        earnedAt: earnedBadges.find((ub) => ub.badgeId === badge.id)?.earnedAt,
        progress: isEarned ? 100 : Math.min((currentProgress / badge.requirement) * 100, 100),
        currentProgress: isEarned ? badge.requirement : currentProgress,
      };
    });

    // ==========================================
    // 📈 QUIZ PERFORMANCE (rata-rata score)
    // ==========================================
    const quizPerformance = await prisma.quizAttempt.aggregate({
      where: { userId },
      _avg: { score: true },
      _count: { id: true },
    });

    // ==========================================
    // 📚 RECOMMENDED MATERIALS (belum diselesaikan)
    // ==========================================
    const completedMaterialIds = await prisma.userProgress.findMany({
      where: { userId, isCompleted: true, materialId: { not: null } },
      select: { materialId: true },
    });

    const completedIds = completedMaterialIds.map((p) => p.materialId).filter(Boolean);

    const recommendedMaterials = await prisma.material.findMany({
      where: {
        isActive: true,
        id: { notIn: completedIds },
      },
      include: {
        chapter: {
          include: {
            materi: {
              select: { title: true, slug: true },
            },
          },
        },
      },
      orderBy: { order: "asc" },
      take: 3,
    });

    // ==========================================
    // 👑 ADMIN ONLY: Additional Stats
    // ==========================================
    let adminStats = null;
    if (userRole === "ADMIN" || userRole === "SUPER_ADMIN") {
      adminStats = await getAdminStats();
    }

    // ==========================================
    // 📤 RESPONSE
    // ==========================================
    res.status(200).json({
      status: "success",
      data: {
        // User Info
        user: {
          id: user.id,
          fullName: user.fullName,
          email: user.email,
          role: user.role,
        },

        // Profile
        profile: {
          username: user.profile?.username,
          photoUrl: user.profile?.photoUrl,
          bio: user.profile?.bio,
          education: user.profile?.education,
          examTarget: user.profile?.examTarget,
          rank: user.profile?.rank || "Pemula",
          lastActiveAt: user.profile?.lastActiveAt,
        },

        // Stats
        stats,

        // Recent Activity
        recentProgress: recentProgress.map((p) => ({
          id: p.id,
          materiTitle: p.materi.title,
          chapterTitle: p.chapter?.title,
          materialTitle: p.material?.title,
          completionDate: p.completionDate,
          xpEarned: p.xpEarned,
          timeSpent: p.timeSpentMinutes,
        })),

        // Badges
        badges: {
          earned: earnedBadges.map((ub) => ub.badge),
          progress: badgeProgress,
        },

        // Quiz Performance
        quizPerformance: {
          averageScore: Math.round(quizPerformance._avg.score || 0),
          totalAttempts: quizPerformance._count.id,
        },

        // Recommendations
        recommendedMaterials: recommendedMaterials.map((m) => ({
          id: m.id,
          title: m.title,
          chapterTitle: m.chapter.title,
          materiTitle: m.chapter.materi.title,
          duration: m.duration,
          xpReward: m.xpReward,
        })),

        // Admin Stats (jika admin)
        ...(adminStats && { adminStats }),
      },
    });
  } catch (error) {
    console.error("❌ Dashboard error:", error);
    res.status(500).json({
      status: "error",
      message: "Gagal memuat dashboard",
      detail: error.message,
    });
  }
};

/**
 * Helper function: Calculate profile completeness percentage
 */
function calculateProfileCompleteness(profile) {
  if (!profile) return 0;

  const fields = [
    profile.username,
    profile.photoUrl,
    profile.bio,
    profile.education,
    profile.examTarget,
    profile.gender,
    profile.address,
  ];

  const filledFields = fields.filter((field) => field !== null && field !== "").length;
  return Math.round((filledFields / fields.length) * 100);
}

/**
 * Helper function: Get admin statistics
 */
async function getAdminStats() {
  try {
    const [totalUsers, totalMateri, totalChapters, totalQuizzes, totalAttempts, activeUsers] =
      await Promise.all([
        prisma.user.count({ where: { role: "USER" } }),
        prisma.materi.count({ where: { isActive: true } }),
        prisma.chapter.count({ where: { isActive: true } }),
        prisma.quiz.count({ where: { isActive: true } }),
        prisma.quizAttempt.count(),
        prisma.user.count({
          where: {
            role: "USER",
            profile: {
              lastActiveAt: {
                gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // 7 hari terakhir
              },
            },
          },
        }),
      ]);

    // Recent user registrations
    const recentUsers = await prisma.user.findMany({
      where: { role: "USER" },
      orderBy: { createdAt: "desc" },
      take: 5,
      select: {
        id: true,
        fullName: true,
        email: true,
        createdAt: true,
      },
    });

    // Top performing users
    const topUsers = await prisma.profile.findMany({
      orderBy: { totalXP: "desc" },
      take: 5,
      include: {
        user: {
          select: {
            fullName: true,
            email: true,
          },
        },
      },
    });

    return {
      overview: {
        totalUsers,
        totalMateri,
        totalChapters,
        totalQuizzes,
        totalAttempts,
        activeUsers,
      },
      recentUsers,
      topUsers: topUsers.map((p) => ({
        name: p.user.fullName,
        email: p.user.email,
        totalXP: p.totalXP,
        rank: p.rank,
      })),
    };
  } catch (error) {
    console.error("❌ Error getting admin stats:", error);
    return null;
  }
}

export default getDashboardData;