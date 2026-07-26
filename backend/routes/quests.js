const express = require("express");
const QuestProgress = require("../models/QuestProgress");
const User = require("../models/User");
const Activity = require("../models/Activity");
const auth = require("../middleware/auth");
const quests = require("../data/quests.json");

const router = express.Router();

// GET /api/quests — List all quests with problems
router.get("/", (req, res) => {
  res.json({ success: true, data: quests });
});

// GET /api/quests/:id — Get single quest detail + problems
router.get("/:id", (req, res) => {
  const quest = quests.find((q) => q.id === req.params.id);
  if (!quest) return res.status(404).json({ message: "Quest not found" });
  res.json({ success: true, data: quest });
});

// GET /api/quests/:id/progress — Get user's progress on a quest
router.get("/:id/progress", auth, async (req, res) => {
  try {
    let progress = await QuestProgress.findOne({
      userId: req.user._id,
      questId: req.params.id,
    });

    if (!progress) {
      const quest = quests.find((q) => q.id === req.params.id);
      return res.json({
        success: true,
        data: {
          questId: req.params.id,
          problemsCompleted: [],
          progress: 0,
          maxProgress: quest ? quest.maxProgress : 0,
          isCompleted: false,
        },
      });
    }

    res.json({ success: true, data: progress });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST /api/quests/:id/progress — Mark a problem as completed
router.post("/:id/progress", auth, async (req, res) => {
  try {
    const { problemId } = req.body;
    const quest = quests.find((q) => q.id === req.params.id);
    if (!quest) return res.status(404).json({ message: "Quest not found" });

    let progress = await QuestProgress.findOne({
      userId: req.user._id,
      questId: req.params.id,
    });

    if (!progress) {
      progress = await QuestProgress.create({
        userId: req.user._id,
        questId: req.params.id,
        problemsCompleted: [],
        progress: 0,
        maxProgress: quest.maxProgress,
      });
    }

    // Add problem if not already completed
    if (problemId && !progress.problemsCompleted.includes(problemId)) {
      progress.problemsCompleted.push(problemId);
      progress.progress = progress.problemsCompleted.length;
    }

    // Check if quest is fully completed
    if (progress.progress >= progress.maxProgress && !progress.isCompleted) {
      progress.isCompleted = true;
      progress.completedAt = new Date();

      // Award XP to user
      await User.findByIdAndUpdate(req.user._id, {
        $inc: { totalXP: quest.xpReward },
      });

      // Log activity
      await Activity.create({
        userId: req.user._id,
        type: "quest_complete",
        title: `Completed: ${quest.title}`,
        description: quest.description,
        xpAmount: quest.xpReward,
        icon: quest.icon,
      });
    }

    await progress.save();

    res.json({ success: true, data: progress, message: "Progress updated" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
