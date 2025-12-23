const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");
const {bookAppointment, cancelAppointment, myAppointment, myAppointments} = require("../controllers/appointmentController");

router.post("/", protect, bookAppointment);
router.get("/my", protect, myAppointments);
router.delete("/:id", protect, cancelAppointment);

module.exports = router;