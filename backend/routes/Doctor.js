const bcrypt = require("bcrypt");
const express = require("express");
const { validateDoctor, Doctor } = require("../models/doctor");

const route = express.Router();

//signup
route.post("/signup", async (req, res) => {
  try {
    const response = validateDoctor(req.body);
    if (response.error)
      return res.status(400).send(response.error.details[0].message);

    const existingDoctor = await Doctor.findOne({ email: req.body.email });
    if (existingDoctor) return res.status(400).send("Use already exists!!");

    const hashPassword = await bcrypt.hash(req.body.password, 10);

    const doctor = new Doctor({
      name: req.body.name,
      email: req.body.email,
      password: hashPassword,
    });
    await doctor.save();
    res.status(200).send(doctor);
  } catch (error) {
    res.status(500).send(error.message);
  }
});

route.post("/login", async (req, res) => {
  try {
    
    const doctor = await Doctor.findOne({ email: req.body.email });
    if (!doctor) return res.status(404).send("User not found");

    const validPassword = await bcrypt.compare(
      req.body.password,
      doctor.password
    );
    if (!validPassword)
      return res.status(400).send("Invalid email or password");

    res.status(200).send({
      _id: doctor._id,
      name: doctor.name,
      email: doctor.email,
      role: doctor.role,
      img: doctor.img
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
});



route.post("/", async (req, res) => {
  try {

    const response = validateDoctor(req.body);
    if (response.error)
      return res.status(400).send(response.error.details[0].message);
    const existingDoctor = await Doctor.findOne({ email: req.body.email });
    if (existingDoctor)
      return res.status(400).send("Doctor already exists");

   
    const hashPassword = await bcrypt.hash(req.body.password, 10);

    const doctor = new Doctor({
      name: req.body.name,
      email: req.body.email,
      password: hashPassword,
      role: req.body.role || "doctor",
      img: req.body.img,
      speciality: req.body.speciality,
      degree: req.body.degree,
      address: req.body.address,
      experience: req.body.experience,
      fees: req.body.fees,
      about: req.body.about,
    });

    await doctor.save();

    res.status(200).send({
      message: "Doctor created successfully",
      doctor,
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
});


route.get("/", async (req, res) => {
  try {
    const doctors = await Doctor.find();
    res.status(200).send(doctors);
  } catch (error) {
    res.status(500).send(error.message);
  }
});

route.get("/:id", async (req, res) => {
  try {
    const doctor = await Doctor.findOne({ _id: req.params.id });
    if (!doctor) return res.status(404).send("Doctor NOT FOUND!!");

    res.status(200).send(doctor);
  } catch (error) {
    res.status(500).send(error.message);
  }
});

route.get("/speciality/:speciality", async (req, res) => {
  try {
    const doctors = await Doctor.find({ speciality: req.params.speciality });
    res.status(200).send(doctors);
  } catch (error) {
    res.status(500).send(error.message);
  }
});

route.delete("/:id", async (req, res) => {
  try {
    const doctor = await Doctor.findByIdAndDelete({ _id: req.params.id });
    if (!doctor) return res.status(404).send("Doctor not found!");

    res.status(200).send(doctor);
  } catch (error) {
    res.status(500).send(error.message);
  }
});

route.put("/:id", async (req, res) => {
  try {
    const doctor = await Doctor.findByIdAndUpdate(
      { _id: req.params.id },
      {
        name: req.body.name,
        email: req.body.email,
        img: req.body.img,
        speciality: req.body.speciality,
        degree: req.body.degree,
        address: req.body.address,
        experience: req.body.experience,
        fees: req.body.fees,
        about: req.body.about,
      },
      { new: true }
    );
    if (!doctor) return res.status(404).send("Doctor not found!");

    res.status(200).send(doctor);
  } catch (error) {
    res.status(500).send(error.message);
  }
});

module.exports = route;
