const Attendance = require("../models/Attendance");

const getToday = () => new Date().toISOString().split("T")[0];

// CHECK-IN
const checkIn = async (req, res) => {
  try {
    const today = getToday();

    const existing = await Attendance.findOne({
      userId: req.user.id,
      date: today
    });

    if (existing) {
      return res.status(400).json({ msg: "Already checked in today" });
    }

    const now = new Date();
    let status = "Present";

    const hour = now.getHours();
    const min = now.getMinutes();

    // Late rule: after 9:30 → Absent
    if (hour > 9 || (hour === 9 && min > 30)) {
      status = "Absent";
    }

    const record = await Attendance.create({
      userId: req.user.id,
      date: today,
      checkIn: now,
      location: req.body.location,
      status
    });

    res.json(record);
  } catch {
    res.status(500).json({ msg: "Check-in error" });
  }
};

// CHECK-OUT
const checkOut = async (req, res) => {
  try {
    const today = getToday();

    const record = await Attendance.findOne({
      userId: req.user.id,
      date: today
    });

    if (!record) return res.status(400).json({ msg: "No check-in found" });

    record.checkOut = new Date();
    await record.save();

    res.json(record);
  } catch {
    res.status(500).json({ msg: "Check-out error" });
  }
};

// SUMMARY
const getSummary = async (req, res) => {
  const records = await Attendance.find({ userId: req.user.id });

  const summary = {
    total: records.length,
    present: records.filter(r => r.status === "Present").length,
    absent: records.filter(r => r.status === "Absent").length
  };

  res.json(summary);
};

module.exports = { checkIn, checkOut, getSummary };