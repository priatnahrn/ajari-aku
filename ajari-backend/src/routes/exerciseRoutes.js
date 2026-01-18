import express from "express";
import * as exerciseController from "../controllers/exerciseController.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/", protect, exerciseController.getPackages);
router.get("/history", protect, exerciseController.getHistory); // 🆕 History route
router.get("/:id", protect, exerciseController.getPackageById);
router.post("/", protect, exerciseController.createPackage); // Create
router.put("/:id", protect, exerciseController.updatePackage); // Update
router.delete("/:id", protect, exerciseController.deletePackage); // Delete
router.get("/attempt/:id", protect, exerciseController.getAttemptById); // 🆕 Route for specific attempt details
router.post("/:id/submit", protect, exerciseController.submitExercise); // 🆕

export default router;
