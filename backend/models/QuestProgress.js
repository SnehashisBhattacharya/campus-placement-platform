const mongoose = require("mongoose");

const questProgressSchema = new mongoose.Schema({
  userId:  { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  questId: { type: String, required: true },
  problemsCompleted: [{ type: String }], // array of problem IDs marked done
  progress:    { type: Number, default: 0 },
  maxProgress: { type: Number, required: true },
  isCompleted: { type: Boolean, default: false },
  startedAt:   { type: Date, default: Date.now },
  completedAt: { type: Date, default: null },
}, { timestamps: true });

// One progress record per user per quest
questProgressSchema.index({ userId: 1, questId: 1 }, { unique: true });

module.exports = mongoose.model("QuestProgress", questProgressSchema);
