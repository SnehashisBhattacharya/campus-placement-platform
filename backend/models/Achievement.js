const mongoose = require("mongoose");

const achievementSchema = new mongoose.Schema({
  userId:        { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  achievementId: { type: String, required: true },
  title:         { type: String, required: true },
  description:   { type: String, default: "" },
  icon:          { type: String, default: "🏆" },
  category:      { type: String, enum: ["learning", "social", "streak", "mastery", "special"], default: "learning" },
  xpReward:      { type: Number, default: 0 },
  progress:      { type: Number, default: 0 },
  maxProgress:   { type: Number, required: true },
  isUnlocked:    { type: Boolean, default: false },
  unlockedAt:    { type: Date, default: null },
}, { timestamps: true });

achievementSchema.index({ userId: 1, achievementId: 1 }, { unique: true });

module.exports = mongoose.model("Achievement", achievementSchema);
