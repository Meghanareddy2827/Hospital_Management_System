const mongoose = require("mongoose");

const appointmentSchema = new mongoose.Schema({
  doctorId: String,
  patientId: String,
  date: String,
  time: String
});

module.exports = mongoose.model("Appointment", appointmentSchema);