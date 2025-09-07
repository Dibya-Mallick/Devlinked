import Chat from "../models/chat.model.js";
import User from "../models/user.model.js";

// Get all conversations for a user
export const getConversations = async (req, res) => {
  try {
    const userId = req.user._id;
    
    const conversations = await Chat.find({
      participants: { $in: [userId] }
    })
    .populate("participants", "fullName profilePic")
    .populate("messages.sender", "fullName profilePic")
    .sort({ updatedAt: -1 });

    res.status(200).json(conversations);
  } catch (error) {
    console.error("Error fetching conversations:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Get or create a chat between two users
export const getOrCreateConversation = async (req, res) => {
  try {
    const { participantId } = req.body;
    const userId = req.user._id;

    if (!participantId) {
      return res.status(400).json({ message: "Participant ID is required" });
    }

    // Check if chat already exists
    let chat = await Chat.findOne({
      participants: { $all: [userId, participantId] }
    }).populate("participants", "fullName profilePic")
      .populate("messages.sender", "fullName profilePic");

    if (!chat) {
      // Create new chat
      chat = new Chat({
        participants: [userId, participantId],
        messages: []
      });
      await chat.save();
      
      chat = await Chat.findById(chat._id)
        .populate("participants", "fullName profilePic")
        .populate("messages.sender", "fullName profilePic");
    }

    res.status(200).json(chat);
  } catch (error) {
    console.error("Error creating/finding conversation:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Get all users for starting new conversations
export const getUsers = async (req, res) => {
  try {
    const userId = req.user._id;
    
    const users = await User.find({ _id: { $ne: userId } })
      .select("fullName profilePic role")
      .sort({ fullName: 1 });

    res.status(200).json(users);
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Save message to database
export const saveMessage = async (req, res) => {
  try {
    const { chatId, content } = req.body;
    const senderId = req.user._id;

    if (!chatId || !content) {
      return res.status(400).json({ message: "Chat ID and content are required" });
    }

    const chat = await Chat.findById(chatId);
    if (!chat) {
      return res.status(404).json({ message: "Chat not found" });
    }

    // Add message to chat
    chat.messages.push({
      sender: senderId,
      content: content,
      timestamp: new Date()
    });

    chat.lastMessage = content;
    chat.lastMessageTime = new Date();

    await chat.save();

    const updatedChat = await Chat.findById(chatId)
      .populate("participants", "fullName profilePic")
      .populate("messages.sender", "fullName profilePic");

    res.status(200).json(updatedChat);
  } catch (error) {
    console.error("Error saving message:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
