import Job from "../models/job.model.js";

export const listJobs = async (req, res) => {
  try {
    const jobs = await Job.find({}).sort({ createdAt: -1 });
    res.status(200).json(jobs);
  } catch (error) {
    console.error("Error listing jobs:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const createJob = async (req, res) => {
  try {
    const user = req.user;
    if (user.role !== 'recruiter') {
      return res.status(403).json({ message: "Only recruiters can post jobs" });
    }

    const { title, description } = req.body;
    if (!title || !description) {
      return res.status(400).json({ message: "Title and description are required" });
    }

    const job = await Job.create({
      recruiter: user._id,
      recruiterName: user.fullName,
      title,
      description
    });

    res.status(201).json(job);
  } catch (error) {
    console.error("Error creating job:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const deleteJob = async (req, res) => {
  try {
    const user = req.user;
    const { jobId } = req.params;

    const job = await Job.findById(jobId);
    if (!job) return res.status(404).json({ message: "Job not found" });

    if (String(job.recruiter) !== String(user._id)) {
      return res.status(403).json({ message: "You can delete only your own jobs" });
    }

    await job.deleteOne();
    res.status(200).json({ message: "Job deleted" });
  } catch (error) {
    console.error("Error deleting job:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};


