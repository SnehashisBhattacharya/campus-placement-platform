const express = require("express");
const CourseEnrollment = require("../models/CourseEnrollment");
const Activity = require("../models/Activity");
const User = require("../models/User");
const auth = require("../middleware/auth");

const router = express.Router();

// POST /api/courses/:id/enroll
router.post("/:id/enroll", auth, async (req, res) => {
  try {
    const existing = await CourseEnrollment.findOne({
      userId: req.user._id,
      courseId: req.params.id,
    });

    if (existing) {
      return res.status(400).json({ message: "Already enrolled" });
    }

    const enrollment = await CourseEnrollment.create({
      userId: req.user._id,
      courseId: req.params.id,
    });

    res.status(201).json({ success: true, data: enrollment, message: "Enrolled successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /api/courses/enrolled — Get user's enrolled courses
router.get("/enrolled", auth, async (req, res) => {
  try {
    const enrollments = await CourseEnrollment.find({ userId: req.user._id });
    res.json({ success: true, data: enrollments });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// PATCH /api/courses/:id/progress — Update module progress
router.patch("/:id/progress", auth, async (req, res) => {
  try {
    const { completedModules, totalModules } = req.body;

    const enrollment = await CourseEnrollment.findOne({
      userId: req.user._id,
      courseId: req.params.id,
    });

    if (!enrollment) {
      return res.status(404).json({ message: "Not enrolled in this course" });
    }

    enrollment.completedModules = completedModules;
    enrollment.progress = Math.round((completedModules / totalModules) * 100);

    // Check if course completed
    if (enrollment.progress >= 100 && !enrollment.completedAt) {
      enrollment.completedAt = new Date();

      await Activity.create({
        userId: req.user._id,
        type: "course_complete",
        title: `Completed a course`,
        description: `Finished all ${totalModules} modules`,
        xpAmount: 100,
        icon: "📚",
      });

      await User.findByIdAndUpdate(req.user._id, { $inc: { totalXP: 100 } });
    }

    await enrollment.save();

    res.json({ success: true, data: enrollment, message: "Progress updated" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
