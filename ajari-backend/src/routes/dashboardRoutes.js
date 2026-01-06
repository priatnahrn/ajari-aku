import express from "express";
import { protect } from "../middlewares/authMiddleware.js";
import { getDashboardData } from "../controllers/dashboardController.js";

const router = express.Router();

/**
 * @route   GET /api/dashboard/overview
 * @desc    Ambil data dashboard utama (role-based)
 * @access  Private (USER, ADMIN, SUPER_ADMIN)
 */
router.get("/overview", protect, getDashboardData);

export default router;
