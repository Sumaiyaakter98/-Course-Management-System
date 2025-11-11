import mongoose from "mongoose";

const courseSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  price: { type: Number, required: true },
  duration: { type: String },
  category: { type: String },
  instructorName: { type: String },
  courseImage: { type: String },
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
});

const Course = mongoose.model("Course", courseSchema);
export default Course;
