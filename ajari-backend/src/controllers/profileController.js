import prisma from "../config/prismaClient.js";

export const updateProfile = async (req, res) => {
  try {
    const { username, bio, gender, education, examTarget } = req.body;
    const userId = req.user.id; // ambil dari middleware JWT

    const profile = await prisma.profile.update({
      where: { userId },
      data: {
        username,
        bio,
        gender,
        education,
        examTarget,
      },
    });

    return res.status(200).json({
      status: "success",
      message: "Profil berhasil diperbarui",
      data: profile,
    });
  } catch (error) {
    console.error("❌ Error update profil:", error);
    return res.status(500).json({
      status: "error",
      message: "Gagal memperbarui profil",
      detail: error.message,
    });
  }
};
