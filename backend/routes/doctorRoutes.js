const express = require("express");
const router = express.Router();
const Doctor = require("../models/doctor");

// Add doctor
router.post("/add", async (req, res) => {
  const doctor = new Doctor(req.body);
  await doctor.save();
  res.json(doctor);
});

// Get all doctors
router.get("/", async (req, res) => {
  const doctors = await Doctor.find();
  res.json(doctors);
});

module.exports = router;