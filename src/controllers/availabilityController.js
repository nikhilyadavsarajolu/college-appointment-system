const Availability = require("../models/Availability");

// for professor availability
const addAvailability = async (req, res) => {
  try {
    const {timeSlot} = req.body;
    if(req.user.role !== "PROFESSOR") {
      return res.status(403).json({message:"Access denied"});
    }
    const availability = await Availability.create({professorId: req.user.id, timeSlot});
    res.status(201).json({message: "Availability added", availability});
  } catch (error) {
    res.status(500).json({message:error.message});
  }
};

//slots availability to meet professor
const getAvailabilityByProfessor = async (req, res) => {
  try {
    const {professorId} = req.params;
    const slots = await Availability.find({professorId, isBooked: false});
    res.status(200).json(slots);

  } catch (error) {
    res.status(500).json({message:error.message});
  }
};
module.exports = {addAvailability, getAvailabilityByProfessor};