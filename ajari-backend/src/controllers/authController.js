// controllers/authController.js
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import prisma from "../config/prismaClient.js";

const JWT_SECRET = process.env.JWT_SECRET || "supersecret123";
const JWT_EXPIRES_IN = "7d";

/**
 * @route   POST /api/auth/register
 * @desc    Register user baru + auto-login
 * @access  Public
 */
export const registerUser = async (req, res) => {
  try {
    const { fullName, email, password, role } = req.body;

    // Validasi input
    if (!fullName || !email || !password) {
      return res.status(400).json({
        status: "error",
        message: "Semua field wajib diisi (fullName, email, password)",
      });
    }

    // Cek email sudah terdaftar
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return res.status(400).json({
        status: "error",
        message: "Email sudah terdaftar",
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user dengan role (default USER)
    const user = await prisma.user.create({
      data: {
        fullName,
        email,
        password: hashedPassword,
        role: role || "USER", // Default USER, bisa ADMIN atau SUPER_ADMIN
        profile: {
          create: {
            username: email.split("@")[0] + Math.floor(Math.random() * 1000),
            bio: "Belum ada bio",
            photoUrl: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`,
          },
        },
      },
      include: { profile: true },
    });

    // Generate JWT token
    const token = jwt.sign(
      {
        id: user.id,
        role: user.role,
      },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN }
    );

    // Simpan token ke cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 hari
    });

    return res.status(201).json({
      status: "success",
      message: "Registrasi berhasil",
      data: {
        id: user.id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
        username: user.profile.username,
        photoUrl: user.profile.photoUrl,
        token,
      },
    });
  } catch (error) {
    console.error("❌ Error registrasi:", error);
    return res.status(500).json({
      status: "error",
      message: "Terjadi kesalahan di server",
      detail: error.message,
    });
  }
};

/**
 * @route   POST /api/auth/login
 * @desc    Login user & kirim JWT (support role)
 * @access  Public
 */
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validasi input
    if (!email || !password) {
      return res.status(400).json({
        status: "error",
        message: "Email dan password wajib diisi",
      });
    }

    // Cari user
    const user = await prisma.user.findUnique({
      where: { email },
      include: { profile: true },
    });

    if (!user) {
      return res.status(400).json({
        status: "error",
        message: "Email tidak ditemukan",
      });
    }

    // Cek user aktif
    if (!user.isActive) {
      return res.status(403).json({
        status: "error",
        message: "Akun Anda telah dinonaktifkan",
      });
    }

    // Verifikasi password
    const validPassword = await bcrypt.compare(password, user.password);

    if (!validPassword) {
      return res.status(400).json({
        status: "error",
        message: "Password salah",
      });
    }

    // Generate JWT token dengan role
    const token = jwt.sign(
      {
        id: user.id,
        role: user.role,
      },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN }
    );

    // Simpan token ke cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    // Update lastActiveAt (only if profile exists)
    if (user.profile) {
      await prisma.profile.update({
        where: { userId: user.id },
        data: { lastActiveAt: new Date() },
      });
    }

    return res.status(200).json({
      status: "success",
      message: "Login berhasil",
      data: {
        id: user.id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
        username: user.profile.username,
        photoUrl: user.profile.photoUrl,
        totalXP: user.profile.totalXP,
        rank: user.profile.rank,
        token,
      },
    });
  } catch (error) {
    console.error("❌ Error login:", error);
    return res.status(500).json({
      status: "error",
      message: "Terjadi kesalahan di server",
      detail: error.message,
    });
  }
};

/**
 * @route   GET /api/auth/me
 * @desc    Dapatkan user login dari token
 * @access  Private
 */
export const getCurrentUser = async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      include: {
        profile: true,
        _count: {
          select: {
            progress: true,
            quizAttempts: true,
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

    return res.status(200).json({
      status: "success",
      data: {
        id: user.id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
        profile: user.profile,
        stats: {
          totalProgress: user._count.progress,
          totalQuizAttempts: user._count.quizAttempts,
          totalBadges: user._count.badges,
        },
      },
    });
  } catch (error) {
    console.error("❌ Error get current user:", error);
    return res.status(500).json({
      status: "error",
      message: "Gagal mengambil data user",
      detail: error.message,
    });
  }
};

/**
 * @route   POST /api/auth/logout
 * @desc    Logout user (hapus cookie)
 * @access  Private
 */
export const logoutUser = async (req, res) => {
  try {
    res.clearCookie("token");
    return res.status(200).json({
      status: "success",
      message: "Logout berhasil",
    });
  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: "Gagal logout",
    });
  }
};
