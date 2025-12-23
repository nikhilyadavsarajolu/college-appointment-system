const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");
const {addAvailability, getAvailabilityByProfessor} = require("../controllers/availabilityController");

router.post("/", protect, addAvailability);
router.get("/:professorId", protect, getAvailabilityByProfessor);

module.exports = router;