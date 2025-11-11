import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import { connectDB } from "./config/database.config.js";
import userRoutes from "./routes/user.routes.js";
import courseRoutes from "./routes/course.routes.js";
// import connectDB from "./config/database.config.js";


dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;


app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({extended:true}))

connectDB()




app.use("/api/users", userRoutes);
app.use("/api/courses", courseRoutes);

app.get("/", (req, res) => {
  res.send("API is running...");
});


app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
