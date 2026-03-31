import User from"../models/user.model.js";
import bcrypt from "bcryptjs"
import crypto from "crypto";
import jwt from "jsonwebtoken";
import {sendEmail} from "../utils/sendEmail.js";

export const signupController = async (req,res) => {
    try {
        const {name,email,phone,password} = req.body;
        const existingUser = await User.findOne({email});

        if(existingUser){
            return res.status(400).json({message:"User already exists"});
        }

        const hashedPassword = await bcrypt.hash(password,10);

        const token = crypto.randomBytes(32).toString("hex");

        const user = await User.create({
            name,
            email,
            phone,
            password:hashedPassword,
            verificationToken:token
        });

        await sendEmail(email,token);

        return res.json({message:"Signup successful. Please verify your email.", token});
    } catch (error) {
        return res.status(500).json({success: false, error: `Internal server error`, message: error.message});
    }
};

export const verifyEmailController = async (req,res) => {

 try {

  const token = req.params.token;

  const user = await User.findOne({ verificationToken: token });

  if(!user){
   return res.status(404).send("Invalid or expired verification link");
  }

  if(user.isVerified){
   return res.status(200).send("Email already verified.");
  }

  user.isVerified = true;
  user.verificationToken = null;

  await user.save();

  return res.status(200).send("Email verified successfully. You can now login.");

 } catch(error){

  return res.status(500).json({
   success:false,
   message:"Internal server error"
  });

 }

};

export const loginController = async (req, res) => {
    try {
        const {email,password} = req.body;
        const user = await User.findOne({email});

        if(!user){
            return res.status(404).json({message:"User not found"});
        }
        const match = await bcrypt.compare(password,user.password);

        if(!match){
            return res.status(400).json({message:"Invalid password"});
        }
        if(!user.isVerified){
            return res.json({
                message:"Please verify your email before login"
            });
        }

        const token = jwt.sign(
            {id:user._id},
            process.env.JWT_SECRET,
            {expiresIn:"1h"}
        );

        return res.status(200).json({success: true, message:"Login success", token});
    } catch (error) {
        return res.status(500).json({sucess: false, error: `Internal server error`, message: error.message})
    }
};

export const dashboardController = async (req, res) => {
    try {
        // req.user is set by authMiddleware (contains decoded JWT with user id)
        const userId = req.user.id;
        
        // Fetch user data (exclude password)
        const user = await User.findById(userId).select('-password -verificationToken');
        
        if (!user) {
            return res.status(404).json({ success: false, message: 'User not found' });
        }

        return res.status(200).json({
            success: true,
            message: 'Welcome to Dashboard',
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                phone: user.phone,
                isVerified: user.isVerified,
                createdAt: user.createdAt
            }
        });
    } catch (error) {
        return res.status(500).json({success: false, error: 'Internal Server Error', message: error.message});
    }
};

export const logoutController = async (req, res) => {
    try {
        // With JWT, logout is handled on client side by removing token
        // This endpoint is for consistency and potential future blacklisting
        return res.status(200).json({
            success: true,
            message: 'Logged out successfully'
        });
    } catch (error) {
        return res.status(500).json({success: false, error: 'Internal Server Error', message: error.message});
    }
};