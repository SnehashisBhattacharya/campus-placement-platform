const express = require("express");
const Achievement = require("../models/Achievement");
const User = require("../models/User");
const auth = require("../middleware/auth");

const router = express.Router();

// Default achievements template
const achievementTemplates = [
  { achievementId: "ach1", title: "First Blood",       description: "Complete your first quest",    icon: "🎯", category: "learning", xpReward: 50,  maxProgress: 1 },
  { achievementId: "ach2", title: "Streak Warrior",    description: "Maintain a 7-day streak",      icon: "🔥", category: "streak",   xpReward: 100, maxProgress: 7 },
  { achievementId: "ach3", title: "Code Marathon",     description: "Solve 50 problems",            icon: "💻", category: "mastery",  xpReward: 200, maxProgress: 50 },
  { achievementId: "ach4", title: "Social Butterfly",  description: "Help 10 peers",                icon: "🦋", category: "social",   xpReward: 150, maxProgress: 10 },
  { achievementId: "ach5", title: "Course Collector",  description: "Complete 5 courses",           icon: "📚", category: "learning", xpReward: 250, maxProgress: 5 },
  { achievementId: "ach6", title: "XP Hunter",         description: "Earn 1000 total XP",           icon: "⚡", category: "mastery",  xpReward: 100, maxProgress: 1000 },
];

// GET /api/achievements — Get all achievements with user progress
router.get("/", auth, async (req, res) => {
  try {
    const userAchievements = await Achievement.find({ userId: req.user._id });

    const result = achievementTemplates.map((template) => {
      const userAch = userAchievements.find((a) => a.achievementId === template.achievementId);
      return {
        ...template,
        progress: userAch ? userAch.progress : 0,
        isUnlocked: userAch ? userAch.isUnlocked : false,
        unlockedAt: userAch ? userAch.unlockedAt : null,
      };
    });

    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST /api/achievements/:id/progress — Update achievement progress (internal use)
router.post("/:id/progress", auth, async (req, res) => {
  try {
    const { increment = 1 } = req.body;
    const template = achievementTemplates.find((a) => a.achievementId === req.params.id);
    if (!template) return res.status(404).json({ message: "Achievement not found" });

    let achievement = await Achievement.findOne({
      userId: req.user._id,
      achievementId: req.params.id,
    });

    if (!achievement) {
      achievement = await Achievement.create({
        userId: req.user._id,
        ...template,
        progress: 0,
      });
    }

    achievement.progress = Math.min(achievement.progress + increment, template.maxProgress);

    // Check if unlocked
    if (achievement.progress >= template.maxProgress && !achievement.isUnlocked) {
      achievement.isUnlocked = true;
      achievement.unlockedAt = new Date();

      // Award XP
      await User.findByIdAndUpdate(req.user._id, {
        $inc: { totalXP: template.xpReward },
      });
    }

    await achievement.save();

    res.json({ success: true, data: achievement });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
