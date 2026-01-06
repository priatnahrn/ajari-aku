import express from "express";
import { protect } from "../middlewares/authMiddleware.js";
import { updateProfile } from "../controllers/profileController.js";

const router = express.Router();

router.put("/update", protect, updateProfile);

export default router;
