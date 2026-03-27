import express from "express";
import {
    userRegistration,
    userLogin,
    getUserProfile,
    updateUserProfile,
    deleteUserAccount
} from "../controller/UserController.js";

const userRouter = express.Router();

// User Registration
userRouter.post("/register", userRegistration);

// User Login
userRouter.post("/login", userLogin);

// Get User Profile
userRouter.get("/profile/:userId", getUserProfile);

// Update User Profile
userRouter.put("/profile/:userId", updateUserProfile);

// Delete User Account
userRouter.delete("/profile/:userId", deleteUserAccount);

export default userRouter;
