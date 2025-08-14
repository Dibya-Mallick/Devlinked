import jwt from "jsonwebtoken";
import User from "../models/user.model.js";

export const protectRoute= async (req, res, next) => {
    
    try {
    const token= req.cookies.jwt;
    if (!token){
        return res.status(401).json({ message: "Unauthorized - No token provided"});
        }
        const decoded= jwt.verify(token, process.env.JWT_SECRET);
        if (!decoded){
        return res.status(401).json({ message: "Unauthorized - Invalid token"});
        }
        const user= User.findById(decoded.userId).select("-password");
        
        req.user= user

        next()
    } catch (error) {
        console.log("Error in protectRoute", error.message);
        return res.status(500).json({ message: "Internal Server error"});
    }
}
