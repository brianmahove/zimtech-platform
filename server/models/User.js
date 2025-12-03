const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  role: { type: String, enum: ["client", "freelancer"] },
  password: String,
  verified: Boolean,
  skills: [String],
  wallet: {
    balance: { type: Number, default: 0 },
    transactions: []
  },
});

userSchema.methods.comparePassword = function (pw) {
  return bcrypt.compare(pw, this.password);
};
module.exports = mongoose.model("User", userSchema);