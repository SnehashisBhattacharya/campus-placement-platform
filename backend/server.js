/**
 * CS CAMPUS — Backend Server
 * Express + MongoDB Atlas
 */
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

// Route imports
const authRoutes         = require("./routes/auth");
const userRoutes         = require("./routes/users");
const questRoutes        = require("./routes/quests");
const leaderboardRoutes  = require("./routes/leaderboard");
const courseRoutes       = require("./routes/courses");
const achievementRoutes  = require("./routes/achievements");
const activityRoutes     = require("./routes/activity");
const chatRoutes         = require("./routes/chat");
const notificationRoutes = require("./routes/notifications");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: [
    "http://localhost:3000",
    /\.vercel\.app$/,
  ],
  credentials: true,
}));
app.use(express.json());

// Routes
app.use("/api/auth",          authRoutes);
app.use("/api/users",         userRoutes);
app.use("/api/quests",        questRoutes);
app.use("/api/leaderboard",   leaderboardRoutes);
app.use("/api/courses",       courseRoutes);
app.use("/api/achievements",  achievementRoutes);
app.use("/api/activity",      activityRoutes);
app.use("/api/chat",          chatRoutes);
app.use("/api/notifications", notificationRoutes);

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "CS Campus API is running 🚀" });
});

// Start server
const startServer = async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`\n🚀 CS Campus API running on http://localhost:${PORT}`);
    console.log(`📡 Health check: http://localhost:${PORT}/api/health\n`);
  });
};

startServer();
