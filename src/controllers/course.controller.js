import mongoose from "mongoose";
import Course from "../models/course.model.js";

const createCourse = async (req, res) => {
  try {
    const { title, description, price, duration, category, instructorName } =
      req.body;

    const courseImage = req.file.path;

    const newData = await Course.create({
      title,
      description,
      price,
      duration,
      category,
      instructorName,
      courseImage,
    });
    return res.status(201).json({
      success: true,
      message: "Course created successfully",
      data: newData,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Course creation failed",
      error: error.message,
    });
  }
};

const getAllCourse = async (req, res) => {
  try {
    const allCourse = await Course.find().sort({ createdAt: -1 });
    return res.status(200).json({
      success: true,
      message: "Data retrieved successfully",
      data: allCourse,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Data retrieved failed",
      error: error.message,
    });
  }
};

//  Single Course by ID
const singleCourseById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "invalid id",
      });
    }
    const data = await Course.findById(id);
    if (!data) {
      return res.status(404).json({
        success: false,
        message: "user not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Data retrieved successfully",
      data,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Data retrieved failed",
      error: error.message,
    });
  }
};

// Update Course by ID
const updateCourse = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = await Course.findByIdAndUpdate(id, req.body, {
      new: true,
    });

    if (!updateData) {
      return res.status(404).json({
        success: false,
        message: "course not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Course updated successfully",
      data: updateData,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Course updating failed",
      error: error.message,
    });
  }
};

// Delete Course by ID
const deleteCourseById = async (req, res) => {
  try {
    const { id } = req.params;
    const deleteData = await Course.findByIdAndDelete(id);

    if (!deleteData) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Course deleted successfully",
      data: deleteData,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Course delete failed",
      error: error.message,
    });
  }
};

const courseController = {
  createCourse,
  getAllCourse,
  singleCourseById,
  updateCourse,
  deleteCourseById,
};

export default courseController;
