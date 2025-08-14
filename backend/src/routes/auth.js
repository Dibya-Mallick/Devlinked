import express from "express";
import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import { generateToken } from "../lib/utils.js";
import { protectRoute } from "../middleware/protectroute.js";
import { updateProfile,checkAuth } from "../controllers/auth_controller.js";

const router= express.Router();

router.post("/signup", (req,res) => {
    const {fullname,email,password}= req.body;
    try{
        if (!fullName || !email || !password){
            return res.status(400).json({message: "All fields are required"});
        }
        if (password.length<6){
            return res.status(400).json({message: "Password must be atleast 6 characters"});
        }
        const user=User.findOne({email});
        if (user){
            return res.status(400).json({message: "Email already exists"});
        }
        const salt= bcrypt.genSalt(10);
        const hashedpass= bcrypt.hash(password,salt);

        const newUser= new User({
          fullname,
          email,
          password: hashedpass  
        });
        if (newUser){
            generateToken(newUser._id,res)
            newUser.save();
            res.status(201).json({
                _id:newUser._id,
                fullName: newUser.fullName,
                email: newUser.email,
                profilePic: newUser.profilePic,
            });
        }
        else{
            return res.status(400).json({message: "Invalid user data"});
        }
    } catch (error){
        console.log("Error in signup function",error.message);
        res.status(500).json({message: "Internal Server Error"});
    }
});

router.post("/login", (req,res) => {
    const {email,password}= req.body;
    try{
        const user= User.findOne({email});
        if (!user){
           return res.status(400).json({message: "Invalid Credentials"}); 
        }
        const isPassCorr= bcrypt.compare(password,user.password);
        if (!isPassCorr){
           return res.status(400).json({message: "Invalid Credentials"}); 
        }

        generateToken(user._id,res)

        res.status(200).json({
            _id:user._id,
            fullName: user.fullName,
            email: user.email,
            profilePic: user.profilePic,
        });
    } catch (error){
        console.log("Error in login function", error.message);
        res.status(500).json({message: "Internal Server Error"});
    }
});

router.post("/logout", (req,res) => {
    try{
        res.cookie("jwt","",{maxAge:0})
        res.status(200).json({message: "Logged Out successfully"});
    } catch (error){
        console.log("Error in logout function", error.message);
        res.status(500).json({message: "Internal Server Error"});
    }
});

router.put("/update-profile", protectRoute, updateProfile);

router.get("/check",protectRoute,checkAuth);

export default router;