const mongoose = require("mongoose");
const schema = new mongoose.Schema({
  title: String,
  description: String,
  skills: [String],
  client: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  budget: Number,
  timeline: String,
  status: { type: String, default: "open" }
});
module.exports = mongoose.model("Project", schema);