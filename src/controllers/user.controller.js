import mongoose from "mongoose";
import authConfigs from "../config/auth.config.js";
import User from "../models/user.model.js";
import bcrypt from "bcrypt";

// Register
const registerUser = async (req, res) => {
  try {
    const { name, email, number, password } = req.body;

    if (!name || !email || !number || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const user = await User.create({
      name,
      email,
      number,
      password,
    });
    return res.status(201).json({
      success: true,
      message: "User register successfully",
      data: user,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "User registration Failed",
      error: error.message,
    });
  }
};

// Login
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "email or password is not correct",
      });
    }

    const isMatched = await bcrypt.compare(password, user.password);

    if (!isMatched) {
      return res.status(404).json({
        success: false,
        message: "email or password is not correct",
      });
    }
    const token = authConfigs.encodeToken(user.email, user._id);
    res.cookie("user-token", token);

    return res.status(200).json({
      success: true,
      message: "Successfully loggedIn",
      user: {
        email: user.email,
        id: user._id,
      },
      token,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "something went wrong",
      error: error.message,
    });
  }
};

// get profile
const getProfile = async (req, res) => {
  try {
    const { id } = req.params;
    console.log(id);
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "invalid id",
      });
    }
    const data = await User.findById(id).select("-password");

    if (!data) {
      return res.status(404).json({
        success: false,
        message: "user not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Profile retrieved successfully",
      data,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Profile retrieved failed",
      error: error.message,
    });
  }
};

// profile update
const profileUpdate = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = await User.findByIdAndUpdate(id, req.body, {
      new: true,
    });

    if (!updateData) {
      return res.status(404).json({
        success: false,
        message: "user not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "profile updated successfully",
      data: updateData,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "profile update failed",
      error: error.message,
    });
  }
};

const userController = { registerUser, loginUser, getProfile, profileUpdate };

export default userController;
