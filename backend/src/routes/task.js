import express from "express";
import { protectRoute } from "../middleware/protectroute.js";
import { getTasks, interestedTask, updateTaskStatus, removeTask } from "../controllers/task_controller.js";

const router = express.Router();

router.get('/', protectRoute, getTasks);
router.post('/interested', protectRoute, interestedTask);
router.put('/:taskId/status', protectRoute, updateTaskStatus);
router.delete('/:taskId', protectRoute, removeTask);

export default router;


