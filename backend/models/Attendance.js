const mongoose = require("mongoose");

const attendanceSchema = new mongoose.Schema({
  userId: String,
  date: { type: String }, // YYYY-MM-DD
  checkIn: Date,
  checkOut: Date,
  location: {
    latitude: Number,
    longitude: Number
  },
  status: String
});

module.exports = mongoose.model("Attendance", attendanceSchema);