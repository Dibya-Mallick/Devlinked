import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }, // freelancer
  jobId: { type: mongoose.Schema.Types.ObjectId, ref: "Job", required: true },
  jobTitle: { type: String, required: true },
  jobDescription: { type: String, required: true },
  recruiter: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  recruiterName: { type: String, required: true },
  status: { type: String, enum: ["interested", "ongoing", "completed"], default: "interested" },
  progress: { type: Number, min: 0, max: 100, default: 0 }
}, { timestamps: true });

taskSchema.index({ user: 1, jobId: 1 }, { unique: true });

const Task = mongoose.model("Task", taskSchema);
export default Task;


