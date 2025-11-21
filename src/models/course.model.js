import mongoose from "mongoose";
// Fields: title, description, price, duration, category, instructorName, courseImage.

const courseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    duration: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true,
    },
    instructorName: {
      type: String,
      required: true,
    },
    courseImage: {
      type: String,
      required: true,
    },
  },
  { timestamps: true, versionKey: false }
);

const Course = mongoose.model("Course", courseSchema);
export default Course;
