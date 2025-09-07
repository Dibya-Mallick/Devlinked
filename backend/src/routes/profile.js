import express from "express";
import { protectRoute } from "../middleware/protectroute.js";
import { getProfile, getProfileById, updateProfile, searchProfiles } from "../controllers/profile_controller.js";

const router = express.Router();

// Get current user's profile
router.get("/", protectRoute, getProfile);

// Get profile by user ID (for recruiters to view freelancer profiles)
router.get("/:userId", protectRoute, getProfileById);

// Update profile
router.put("/", protectRoute, updateProfile);

// Search profiles (for recruiters)
router.get("/search", protectRoute, searchProfiles);

export default router;
