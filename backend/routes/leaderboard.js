const express = require("express");
const User = require("../models/User");

const router = express.Router();

// GET /api/leaderboard?period=all_time|weekly|monthly
router.get("/", async (req, res) => {
  try {
    const { period = "all_time", limit = 20 } = req.query;

    let sortField = "totalXP";
    if (period === "weekly") sortField = "totalXP"; // In production, track weekly XP separately

    const users = await User.find()
      .sort({ [sortField]: -1 })
      .limit(parseInt(limit))
      .select("displayName photoURL level totalXP streak");

    const leaderboard = users.map((user, index) => ({
      rank: index + 1,
      user: {
        id: user._id,
        displayName: user.displayName,
        photoURL: user.photoURL,
        level: user.level,
      },
      totalXP: user.totalXP,
      streak: user.streak,
    }));

    res.json({ success: true, data: leaderboard });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
