const mongoose = require("mongoose");

const activitySchema = new mongoose.Schema({
  userId:      { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  type:        { type: String, enum: ["xp_gain", "quest_complete", "course_complete", "achievement", "streak", "project", "level_up"], required: true },
  title:       { type: String, required: true },
  description: { type: String, default: "" },
  xpAmount:    { type: Number, default: 0 },
  icon:        { type: String, default: "⭐" },
}, { timestamps: true });

activitySchema.index({ userId: 1, createdAt: -1 });

module.exports = mongoose.model("Activity", activitySchema);
