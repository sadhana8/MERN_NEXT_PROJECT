import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [ true, "Name is required" ],
        trim: true,
        maxlength: [ 100, "Name cannot exceed 100 characters" ],
        minlength: [ 2, "Name should have at least 2 characters" ],
    },
    email: {
        type: String,
        required: [ true, "Email is required" ],
        trim: true,
        unique: true,
        match: [ /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, "Please fill a valid email address" ],
        lowercase: true,
    },
    password: {
        type: String,
        required: [ true, "Password is required" ],
        minlength: [ 6, "Password should have at least 6 characters" ],
        trim: true,
    
    }
}, { timestamps: true });

const User = mongoose.model("User", userSchema);
export default User;