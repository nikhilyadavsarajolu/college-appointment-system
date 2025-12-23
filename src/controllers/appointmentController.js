const Appointment = require("../models/Appointment");
const Availability = require("../models/Availability");

//Booking appointements
const bookAppointment = async (req, res) => {
  try {
    const {availabilityId} = req.body;
    if(req.user.role !== "STUDENT") {
      return res.status(403).json({message:"Only students can book appointment"});
    }
    const slot = await Availability.findById(availabilityId);
    if(!slot || slot.isBooked) {
      return res.status(400).json({message:"Slot not available"});
    }
    //creating an appointment
    const appointment = await Appointment.create({
      studentId: req.user.id,
      professorId: slot.professorId,
      timeSlot: slot.timeSlot
    });
    //marking slot as booked
    slot.isBooked = true;
    await slot.save();

    res.status(201).json({message:"Appointment booked", appointment});
  } catch (error) {
    res.status(500).json({message:error.message});
  }
};

//appointments can be cancelled by professor
const cancelAppointment = async (req, res) => {
  try {
    const {id} = req.params;
    if(req.user.role !== "PROFESSOR") {
      return res.status(403).json({message:"Only professors can cancel appointments"});
    }
    const appointment = await Appointment.findById(id);
    if(!appointment) {
      return res.status(404).json({message:"Appointment not found"});
    }
    appointment.status = "CANCELLED",
    await appointment.save();

    //free the slot again
    await Availability.findOneAndUpdate({professorId: appointment.professorId, timeSlot: appointment.timeSlot}, {isBooked: false});
    res.status(200).json({message:"Appointment cancelled"});
  } catch (error) {
    res.status(500).json({message:error.message});
  }
};

//can view their own appointments
const myAppointments = async (req, res) => {
  try {
    if(req.user.role !== "STUDENT") {
      return res.status(403).json({message:"Access denied"});
    }
    const appointments = await Appointment.find({studentId: req.user.id, status: "BOOKED"});
    res.status(200).json(appointments);
  } catch (error) {
    res.status(500).json({message:error.message});
  }
};
module.exports = {bookAppointment, cancelAppointment, myAppointments};