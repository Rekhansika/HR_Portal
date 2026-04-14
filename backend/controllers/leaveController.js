const Leave = require("../models/Leave");

const applyLeave = async (req, res) => {
  try {
    const { date, reason } = req.body;

    const existing = await Leave.findOne({
      userId: req.user.id,
      date
    });

    if (existing) {
      return res.status(400).json({ msg: "Leave already applied for this date" });
    }

    const count = await Leave.countDocuments({ userId: req.user.id });

    const type = count === 0 ? "Paid Leave" : "Follow-up";

    const leave = await Leave.create({
      userId: req.user.id,
      date,
      reason,
      type
    });

    res.json(leave);
  } catch {
    res.status(500).json({ msg: "Leave error" });
  }
};

const getLeaves = async (req, res) => {
  const leaves = await Leave.find({ userId: req.user.id });
  res.json(leaves);
};

const approveLeave = async (req, res) => {
  const leave = await Leave.findById(req.params.id);

  leave.status = req.body.status; // Approved / Rejected
  await leave.save();

  res.json(leave);
};

module.exports = { applyLeave, getLeaves, approveLeave };