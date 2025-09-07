import express from "express";
import { protectRoute } from "../middleware/protectroute.js";
import { signup, login, logout, updateProfile,checkAuth } from "../controllers/auth_controller.js";

const router= express.Router();

router.post("/signup", signup);

router.post("/login", login);

router.post("/logout", logout);

router.put("/update-profile", protectRoute, updateProfile);

router.get("/check",protectRoute,checkAuth);

export default router;