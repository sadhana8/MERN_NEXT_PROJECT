import User from "../models/user.model.js";

export const getUsers = async (req, res, next) => {
    try {
        const users = await User.find();
        res.status(200).json({
            success: true,
            data: users
        });
    } catch (error) {
        next(error);
    }   
};

export const getUser = async (res,req,next) => {
    try {
        const user = await User.findById(req.params.id).select('-password');

        if (!user) {
            const error = new Error('User not found');
            error.status = 404;
            throw error;
        }
          res.status(200).json({
            success: true,
            data: user
        });
    } catch (error) {
        next(error);
    }   
};

export const updateUser = async (req, res, next) => {
    try {
        const { userId } = req.params;
        const updates = req.body;
        const options = { new: true }; // Return the updated document

        const updatedUser = await User.findByIdAndUpdate(userId, updates, options);

        if (!updatedUser) {         
            const error = new Error('User not found');
            error.status = 404;
            throw error;
        }
        res.status(200).json({
            success: true,
            message: 'User updatedd successfully',
            data: updatedUser
        });
    }
    catch (error) {
        next(error);
    }
};

export const deleteUser = async (req, res, next) => {
    try {
        const { userId } = req.params;
        const deletedUser = await User.find
ByIdAndDelete(userId);

        if (!deletedUser) {
            const error = new Error('User not found');
            error.status = 404;
            throw error;
        }
        res.status(200).json({
            success: true,
            message: 'User deleted successfully',
        });
    } catch (error) {
        next(error);
    }
}   


export const getProfile = async (req, res, next) => {
    try {
        const userId = req.user.userId;
        const user = await User.findById(userId).select('-password'); // Exclude password field
        if (!user) {
            const error = new Error('User not found');
            error.status = 404;
            throw error;
        }
        res.status(200).json({
            success: true,
            data: user
        });
    } catch (error) {
        next(error);
    }
};


