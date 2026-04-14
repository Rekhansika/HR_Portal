const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const adminOnly = require("../middleware/roleMiddleware");

const {
  applyLeave,
  getLeaves,
  approveLeave
} = require("../controllers/leaveController");

router.post("/apply", auth, applyLeave);
router.get("/", auth, getLeaves);
router.put("/:id", auth, adminOnly, approveLeave);

module.exports = router;