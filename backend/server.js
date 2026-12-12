const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const storyRoutes = require("./routes/storyRoutes");
const placeRoutes = require("./routes/placeRoutes");
const timelineRoutes = require("./routes/timelineRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Homepage APIs
app.use("/api/v1/stories", storyRoutes);
app.use("/api/v1/places", placeRoutes);
app.use("/api/v1/timeline", timelineRoutes);

// Test Route
app.get("/", (req, res) => {
  res.status(200).json({
    status: "success",
    message: "KEMETRA Backend is running!"
  });
});

// Server
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`KEMETRA Backend running on port ${PORT}`);
  });
};

startServer();