const mongoose = require("mongoose");

const leaveSchema = new mongoose.Schema({
  userId: String,
  date: String,
  reason: String,
  type: String,
  status: { type: String, default: "Pending" }
});

module.exports = mongoose.model("Leave", leaveSchema);