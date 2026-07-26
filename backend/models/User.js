const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema({
  email:       { type: String, required: true, unique: true, lowercase: true, trim: true },
  password:    { type: String, required: true, minlength: 6 },
  displayName: { type: String, required: true, trim: true },
  photoURL:    { type: String, default: null },
  role:        { type: String, enum: ["student", "admin", "mentor"], default: "student" },
  totalXP:     { type: Number, default: 0 },
  level:       { type: Number, default: 1 },
  streak:      { type: Number, default: 0 },
  rank:        { type: Number, default: 0 },
  badges: [{
    name:        String,
    description: String,
    icon:        String,
    rarity:      { type: String, enum: ["common", "rare", "epic", "legendary"] },
    earnedAt:    String,
  }],
  skills: [{
    name:  String,
    level: Number,
    xp:    Number,
  }],
  lastActiveAt: { type: Date, default: Date.now },
}, { timestamps: true });

// Hash password before saving
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

// Compare password method
userSchema.methods.comparePassword = async function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

// Remove password from JSON output
userSchema.methods.toJSON = function () {
  const obj = this.toObject();
  delete obj.password;
  return obj;
};

module.exports = mongoose.model("User", userSchema);
