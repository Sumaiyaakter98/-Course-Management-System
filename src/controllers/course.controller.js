import Course from "../models/course.model.js";

//  Create
export const createCourse = async (req, res) => {
  const { title, description, price, duration, category, instructorName, courseImage } = req.body;
  const course = await Course.create({
    title,
    description,
    price,
    duration,
    category,
    instructorName,
    courseImage,
    user: req.user._id,
  });
  res.status(201).json({message:"Create course succesfully"
    ,course}
    );
};

//  Get all
export const getCourses = async (req, res) => {
  const courses = await Course.find();
  res.json(courses);
};

//  Get single
export const getCourseById = async (req, res) => {
  const course = await Course.findById(req.params.id);
  if (course) res.json(course);
  else res.status(404).json({ message: "Course not found" });
};

//  Update
export const updateCourse = async (req, res) => {
  const course = await Course.findById(req.params.id);
  if (course) {
    Object.assign(course, req.body);
    await course.save();
    res.json(course);
  } else {
    res.status(404).json({ message: "Course not found" });
  }
};

//  Delete
export const deleteCourse = async (req, res) => {
  const course = await Course.findById(req.params.id);
  if (course) {
    await course.deleteOne();
    res.json({ message: "Course deleted" });
  } else {
    res.status(404).json({ message: "Course not found" });
  }
};
