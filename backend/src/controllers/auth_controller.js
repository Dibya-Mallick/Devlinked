import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import { generateToken } from "../lib/utils.js";
import cloudinary from "../lib/cloudinary.js";

export const updateProfile =async (req,res) => { 
    try {
        const {profilePic}= req.body;
        const userId=req.user._id;

        if (!profilePic){
        return res.status(400).json({ message: "Profile picture required!"});        
        }
        const uploadResponse= cloudinary.uploader.upload(profilePic);  
        const updateUser= User.findIdAndUpdate(userId,{profilePic:uploadResponse.secure_url},{new:true});
        res.status(200).json(updateUser);
    } catch (error) {
        console.log("Error in update profile", error);
        res.status(500).json({ message: "Internal Server error"});
    }
};

export const checkAuth= (req,res) => {
  try {
    res.status(200).json(req.user);
  } catch (error) {
            console.log("Error in checkAuth", error.message);
            res.status(500).json({ message: "Internal Server error"});
  }  
};