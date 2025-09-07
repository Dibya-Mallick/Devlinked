import Profile from "../models/profile.model.js";
import User from "../models/user.model.js";

// Get user profile
export const getProfile = async (req, res) => {
  try {
    const userId = req.user._id;
    
    let profile = await Profile.findOne({ userId }).populate("userId", "fullName email role");
    
    if (!profile) {
      // Create default profile if it doesn't exist
      profile = new Profile({
        userId: userId,
        name: req.user.fullName,
        bio: "",
        location: "",
        socialLinks: [],
        featuredLinks: [],
        education: [],
        skills: []
      });
      await profile.save();
      profile = await Profile.findOne({ userId }).populate("userId", "fullName email role");
    }

    res.status(200).json(profile);
  } catch (error) {
    console.error("Error fetching profile:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Get profile by user ID (for recruiters to view freelancer profiles)
export const getProfileById = async (req, res) => {
  try {
    const { userId } = req.params;
    
    const profile = await Profile.findOne({ userId }).populate("userId", "fullName email role");
    
    if (!profile) {
      return res.status(404).json({ message: "Profile not found" });
    }

    res.status(200).json(profile);
  } catch (error) {
    console.error("Error fetching profile by ID:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Update profile
export const updateProfile = async (req, res) => {
  try {
    const userId = req.user._id;
    const { name, bio, location, socialLinks, featuredLinks, education, skills } = req.body;

    let profile = await Profile.findOne({ userId });
    
    if (!profile) {
      // Create new profile if it doesn't exist
      profile = new Profile({
        userId: userId,
        name: name || req.user.fullName,
        bio: bio || "",
        location: location || "",
        socialLinks: socialLinks || [],
        featuredLinks: featuredLinks || [],
        education: education || [],
        skills: skills || []
      });
    } else {
      // Update existing profile
      profile.name = name || profile.name;
      profile.bio = bio !== undefined ? bio : profile.bio;
      profile.location = location !== undefined ? location : profile.location;
      profile.socialLinks = socialLinks || profile.socialLinks;
      profile.featuredLinks = featuredLinks || profile.featuredLinks;
      profile.education = education || profile.education;
      profile.skills = skills || profile.skills;
    }

    await profile.save();
    
    const updatedProfile = await Profile.findOne({ userId }).populate("userId", "fullName email role");
    
    res.status(200).json(updatedProfile);
  } catch (error) {
    console.error("Error updating profile:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Search profiles (for recruiters)
export const searchProfiles = async (req, res) => {
  try {
    const { query } = req.query;
    
    if (!query) {
      return res.status(400).json({ message: "Search query is required" });
    }

    // Search for freelancers with matching name, skills, or bio
    const profiles = await Profile.find({
      $and: [
        { userId: { $ne: req.user._id } }, // Exclude current user
        {
          $or: [
            { name: { $regex: query, $options: 'i' } },
            { bio: { $regex: query, $options: 'i' } },
            { skills: { $in: [new RegExp(query, 'i')] } }
          ]
        }
      ]
    }).populate("userId", "fullName email role");

    res.status(200).json(profiles);
  } catch (error) {
    console.error("Error searching profiles:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
