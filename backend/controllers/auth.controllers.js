import express from "express";
import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import genToken from "../utils/token.js";

// SignUp Controller
export const signUp = async (req , res) => {
    try{
        const {fullName,email,password,mobile,role}=req.body;
        const user = await User.findOne({email});
        if(user){
            return res.status(400).json({message: "User already exists"});
        }
        if(password.length < 6){
            return res.status(400).json({message: "Password must be at least 6 characters long"});
        }else if(password.length > 20){
            return res.status(400).json({message: "Password must be less than 20 characters long"});
        }else if(!/\d/.test(password)){
            return res.status(400).json({message: "Password must contain at least one number"});
        }else if(!/[A-Z]/.test(password)){
            return res.status(400).json({message: "Password must contain at least one uppercase letter"});
        }else if(!/[a-z]/.test(password)){
            return res.status(400).json({message: "Password must contain at least one lowercase letter"});
        }else if(!/[!@#$%^&*]/.test(password)){
            return res.status(400).json({message: "Password must contain at least one special character"});
        }
        if(mobile.toString().length !== 10){
            return res.status(400).json({message: "Mobile number must be 10 digits long"});
        }           
        const hashedPassword = await bcrypt.hash(password, 10);
        
        user = new User({
            fullName,
            email,
            password: hashedPassword,
            mobile,
            role
        });
        const token = genToken(user._id);
        res.cookie("token",token,{
            secure: false,
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days 
            httpOnly: true, 
        })
 
        return res.status(201).json(user);
    }catch(err){
        res.status(500).json(`SignUp Error: ${err.message}`);
    }
}

// SignIn Controller
export const signIn = async (req , res) => {
    try{
        const {email,password} = req.body;
        const user = await User.findOne({email});
        if(!user){
            return res.status(400).json({message: "Invalid email or password"});
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch){
            return res.status(400).json({message: "Invalid email or password"});
        }
        const token = genToken(user._id);
        res.cookie("token",token,{
            secure: false,
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days 
            httpOnly: true, 
        })
 
        return res.status(200).json(user);
    }catch(err){
        res.status(500).json(`SignIn Error: ${err.message}`);
    }
}

// SignOut Controller
export const signOut = async (req , res) => {
    try{
        res.clearCookie("token");
        return res.status(200).json({message: "Signed out successfully"});
    }catch(err){
        res.status(500).json(`SignOut Error: ${err.message}`);
    }
}
