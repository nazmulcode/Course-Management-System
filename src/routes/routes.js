import express from "express";
import userController from "../controllers/user.controller.js";
import { validateUser } from "../middlewares/validation.middleware.js";
import courseController from "../controllers/course.controller.js";
import upload from "../config/multer.config.js";

const router = express.Router();

router.post("/register", userController.registerUser);
router.post("/login", userController.loginUser);

// Profile
router.get("/profile/:id", validateUser, userController.getProfile);
router.put("/profileUpdate/:id", validateUser, userController.profileUpdate);

// Course
router.post(
  "/createCourse",
  validateUser,
  upload.single("courseImage"),
  courseController.createCourse
);

router.get("/course", validateUser, courseController.getAllCourse);

router.get(
  "/singleCourse/:id",
  validateUser,
  courseController.singleCourseById
);

router.put(
  "/updateCourse/:id",
  validateUser,
  upload.single("courseImage"),
  courseController.updateCourse
);

router.delete(
  "/deleteCourse/:id",
  validateUser,
  courseController.deleteCourseById
);

export default router;
