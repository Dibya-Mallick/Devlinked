import express from "express";
import dotenv from "dotenv";
import { createServer } from "http";
import { Server } from "socket.io";
import authRoutes from "./routes/auth.js";
import messageRoutes from "./routes/message.js";
import chatRoutes from "./routes/chat.js";
import jobRoutes from "./routes/job.js";
import taskRoutes from "./routes/task.js";
import profileRoutes from "./routes/profile.js";
import {connectDB} from "./lib/db.js";
import cookieParser from "cookie-parser";

const app = express();
const server = createServer(app);
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"]
  }
});

dotenv.config()
const PORT= process.env.PORT

app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", authRoutes);
app.use("/api/messages", messageRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/jobs", jobRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/profile", profileRoutes);

// Socket.IO connection handling
io.on("connection", (socket) => {
  console.log("A user connected:", socket.id);

  // Join a chat room
  socket.on("join_room", (roomId) => {
    socket.join(roomId);
    console.log(`User ${socket.id} joined room: ${roomId}`);
  });

  // Handle sending messages
  socket.on("send_message", (data) => {
    socket.to(data.roomId).emit("receive_message", data);
  });

  // Handle typing indicators
  socket.on("typing", (data) => {
    socket.to(data.roomId).emit("user_typing", data);
  });

  // Handle stop typing
  socket.on("stop_typing", (data) => {
    socket.to(data.roomId).emit("user_stop_typing", data);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

server.listen(PORT, ()=> {
    console.log("Server is running on port:" +PORT);
    connectDB();
});