import express from "express";
import { protectRoute } from "../middleware/protectroute.js";
import { 
  getConversations, getOrCreateConversation, getUsers, saveMessage } from "../controllers/chat_controller.js";

const router = express.Router();

// Get all conversations for a user
router.get("/conversations", protectRoute, getConversations);

// Get or create a chat between two users
router.post("/conversation", protectRoute, getOrCreateConversation);

// Get all users for starting new conversations
router.get("/users", protectRoute, getUsers);

// Save message to database
router.post("/message", protectRoute, saveMessage);

export default router;
