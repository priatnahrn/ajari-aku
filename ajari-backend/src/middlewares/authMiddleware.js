import jwt from "jsonwebtoken";
import prisma from "../config/prismaClient.js";

const JWT_SECRET = process.env.JWT_SECRET || "supersecret123";

/**
 * 🛡️ Middleware utama untuk verifikasi token JWT
 * Dapat digunakan untuk semua role (USER, ADMIN, SUPER_ADMIN)
 */
export const protect = async (req, res, next) => {
  try {
    // Ambil token dari cookie atau header Authorization
    const token = req.cookies.token || req.headers.authorization?.split(" ")[1];

    if (!token) {
      return res.status(401).json({
        status: "error",
        message: "Token tidak ditemukan. Silakan login terlebih dahulu.",
      });
    }

    // Verifikasi token
    const decoded = jwt.verify(token, JWT_SECRET);

    // Cek apakah user masih aktif di database
    const user = await prisma.user.findUnique({
      where: { id: decoded.id },
      select: {
        id: true,
        email: true,
        fullName: true,
        role: true,
        isActive: true,
      },
    });

    if (!user) {
      return res.status(404).json({
        status: "error",
        message: "User tidak ditemukan.",
      });
    }

    if (!user.isActive) {
      return res.status(403).json({
        status: "error",
        message: "Akun Anda telah dinonaktifkan.",
      });
    }

    // Attach user ke request agar bisa diakses controller
    req.user = user;
    next();
  } catch (error) {
    console.error("❌ Token verification error:", error);

    if (error.name === "TokenExpiredError") {
      return res.status(401).json({
        status: "error",
        message: "Token kedaluwarsa. Silakan login kembali.",
      });
    }

    return res.status(401).json({
      status: "error",
      message: "Token tidak valid.",
    });
  }
};

/**
 * 👑 Middleware untuk admin & super admin
 */
export const adminOnly = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({
      status: "error",
      message: "Unauthorized.",
    });
  }

  if (req.user.role !== "ADMIN" && req.user.role !== "SUPER_ADMIN") {
    return res.status(403).json({
      status: "error",
      message: "Akses ditolak. Hanya admin yang dapat mengakses.",
    });
  }

  next();
};

/**
 * 🦸 Middleware khusus Super Admin
 */
export const superAdminOnly = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({
      status: "error",
      message: "Unauthorized.",
    });
  }

  if (req.user.role !== "SUPER_ADMIN") {
    return res.status(403).json({
      status: "error",
      message: "Akses ditolak. Hanya super admin yang dapat mengakses.",
    });
  }

  next();
};

/**
 * 🎭 Middleware fleksibel untuk cek multiple roles
 * Contoh penggunaan:
 *    router.get("/admin", protect, checkRole(["ADMIN", "SUPER_ADMIN"]), handler)
 */
export const checkRole = (allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        status: "error",
        message: "Unauthorized.",
      });
    }

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        status: "error",
        message: `Akses ditolak. Hanya ${allowedRoles.join(
          " atau "
        )} yang dapat mengakses.`,
      });
    }

    next();
  };
};
