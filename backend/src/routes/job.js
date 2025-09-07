import express from "express";
import { protectRoute } from "../middleware/protectroute.js";
import { listJobs, createJob, deleteJob } from "../controllers/job_controller.js";

const router = express.Router();

router.get("/", protectRoute, listJobs);
router.post("/", protectRoute, createJob);
router.delete("/:jobId", protectRoute, deleteJob);

export default router;


