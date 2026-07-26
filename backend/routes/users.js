const express = require("express");
const User = require("../models/User");
const auth = require("../middleware/auth");

const router = express.Router();

// GET /api/users/:id — Get user profile
router.get("/:id", auth, async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json({ success: true, data: user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// PATCH /api/users/:id — Update profile
router.patch("/:id", auth, async (req, res) => {
  try {
    // Users can only update their own profile
    if (req.user._id.toString() !== req.params.id) {
      return res.status(403).json({ message: "Not authorized" });
    }

    const allowed = ["displayName", "photoURL"];
    const updates = {};
    for (const key of allowed) {
      if (req.body[key] !== undefined) updates[key] = req.body[key];
    }

    const user = await User.findByIdAndUpdate(req.params.id, updates, { new: true });
    res.json({ success: true, data: user, message: "Profile updated" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /api/users/:id/stats — Get XP, level, streak
router.get("/:id/stats", auth, async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("totalXP level streak rank badges");
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json({ success: true, data: user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
