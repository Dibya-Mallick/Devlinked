import Task from "../models/task.model.js";
import Job from "../models/job.model.js";

export const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.user._id }).sort({ updatedAt: -1 });
    res.status(200).json(tasks);
  } catch (e) {
    console.error('Error fetching tasks', e);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const interestedTask = async (req, res) => {
  try {
    const { jobId } = req.body;
    const job = await Job.findById(jobId);
    if (!job) return res.status(404).json({ message: 'Job not found' });

    const task = await Task.findOneAndUpdate(
      { user: req.user._id, jobId: job._id },
      { 
        user: req.user._id,
        jobId: job._id,
        jobTitle: job.title,
        jobDescription: job.description,
        recruiter: job.recruiter,
        recruiterName: job.recruiterName,
        status: 'interested'
      },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    res.status(200).json(task);
  } catch (e) {
    console.error('Error creating interested task', e);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const updateTaskStatus = async (req, res) => {
  try {
    const { taskId } = req.params;
    const { status, progress } = req.body;
    
    // Validate status if provided
    if (status && !['interested', 'ongoing', 'completed'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    const task = await Task.findOne({ _id: taskId, user: req.user._id });
    if (!task) return res.status(404).json({ message: 'Task not found' });

    // Update status if provided
    if (status) {
      task.status = status;
    }
    
    // Update progress if provided
    if (progress !== undefined) {
      task.progress = progress;
    }
    
    await task.save();
    res.status(200).json(task);
  } catch (e) {
    console.error('Error updating task status', e);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const removeTask = async (req, res) => {
  try {
    const { taskId } = req.params;
    const task = await Task.findOne({ _id: taskId, user: req.user._id });
    if (!task) return res.status(404).json({ message: 'Task not found' });
    await task.deleteOne();
    res.status(200).json({ message: 'Task removed' });
  } catch (e) {
    console.error('Error removing task', e);
    res.status(500).json({ message: 'Internal server error' });
  }
};


