const mongoose = require("mongoose");

const courseEnrollmentSchema = new mongoose.Schema({
  userId:           { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  courseId:         { type: String, required: true },
  progress:         { type: Number, default: 0 },
  completedModules: { type: Number, default: 0 },
  enrolledAt:       { type: Date, default: Date.now },
  completedAt:      { type: Date, default: null },
}, { timestamps: true });

courseEnrollmentSchema.index({ userId: 1, courseId: 1 }, { unique: true });

module.exports = mongoose.model("CourseEnrollment", courseEnrollmentSchema);
