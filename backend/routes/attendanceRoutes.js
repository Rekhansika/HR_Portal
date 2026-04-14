const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const { checkIn, checkOut, getSummary } = require("../controllers/attendanceController");

router.post("/checkin", auth, checkIn);
router.post("/checkout", auth, checkOut);
router.get("/summary", auth, getSummary);

module.exports = router;