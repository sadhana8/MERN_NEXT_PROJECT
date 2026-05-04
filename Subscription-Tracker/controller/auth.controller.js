import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { JWT_SECRET, JWT_EXPIRES_IN } from "../config/env.js";
import User from "../models/user.model.js";

export const signUp  = async (req, res, next) => {

    const session = await mongoose.startSession();
    session.startTransaction();
    try {
        // Your signup logic here 
        const { name, email, password } = req.body;

        //Check if a user already exists with the same email
        const existingUSer = await User.findOne({ email });
        if (existingUSer) {
            const error = new Error('User already exists with this email');
            error.status = 409;
            throw error;
        }

        //Hash Password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUsers = await User.create( [{ name, email, password: hashedPassword }], { session });
        const token = jwt.sign({userId: newUsers[0]._id}, JWT_SECRET, {expiresIn: JWT_EXPIRES_IN});
       
        await session.commitTransaction();
        session.endSession();
        res.status(201).json({
            success:true,
            message: 'User signed up successfully',
            data:{
                token,
                userId: newUsers[0]._id,
            }
         });
    } catch (error) {
        await session.abortTransaction();
        session.endSession();
        next(error);
    }
}

export const  signIn = async (req, res, next) => {
    try{
 
        const { email, password } = req.body;
        //Check if user exists with the provided email
        const user = await User.findOne({ email });
        if(!user){
            const error = new Error('Invalid email or password');
            error.status = 404;
            throw error;
        }
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if(!isPasswordValid){
            const error = new Error('Invalid email or password');
            error.status = 401;
            throw error;
        }
        const token = jwt.sign({ userId: user._id }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
        res.status(200).json({
            success: true,
            message: 'User signed in successfully',
            data: {
                token,
                userId: user._id,
            }
        });
    }
    catch (error){
        next(error);
    }
}

export const  signOut = async (req, res, next) => {}
 