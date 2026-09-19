const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const quizRoutes = require("./routes/quizRoutes");
const skillRoutes = require("./routes/skillRoutes");
const aiRoutes = require("./routes/aiRoutes");


const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/quiz", quizRoutes);
app.use("/api/skill", skillRoutes);
app.use("/api/ai", aiRoutes);

 

// Connect Database
connectDB();

 


// Test Route
app.get("/", (req, res) => {
  res.send("EduPath Backend Running 🚀");
});

app.get("/api/test", (req, res) => {
  res.send("API working perfectly 🚀");
});

const PORT = process.env.PORT || 5000;

// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
// });

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});
