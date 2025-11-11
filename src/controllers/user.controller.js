import User from "../models/user.model.js";
import jwt from "jsonwebtoken";

//  Register
export const registerUser = async (req, res) => {
  const { name, email, password, phoneNumber } = req.body;
  const userExists = await User.findOne({ email });
  if (userExists) return res.status(400).json({ message: "User already exists" });

  const user = await User.create({ name, email, password, phoneNumber });
  res.status(201).json({ message: "User registered successfully", user });
};

//  Login
export const loginUser = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });

  if (user && (await user.matchPassword(password))) {
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "5d" });
    res.cookie("token", token, { httpOnly: true });
    res.json({ message: "Login successful", user,token });
  } else {
    res.status(401).json({ message: "Invalid credentials" });
  }
};

//  Get Profile
export const getProfile = (req, res) => {
  res.json(req.user);
};

//  Update Profile
export const updateProfile = async (req, res) => {
  const user = await User.findById(req.user._id);
  if (user) {
    user.name = req.body.name || user.name;
    user.phoneNumber = req.body.phoneNumber || user.phoneNumber;
    await user.save();
    res.json({ message: "Profile updated", user });
  } else {
    res.status(404).json({ message: "User not found" });
  }
};
