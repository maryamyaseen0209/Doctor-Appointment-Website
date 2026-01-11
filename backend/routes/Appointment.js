const bcrypt = require('bcrypt');
const express= require('express');
const { Appointment, validateAppointments } = require('../models/appointment');
const { Doctor } = require('../models/doctor');

const route= express.Router();

route.get('/',async(req,res)=>{
    try {
        const appointments= await Appointment.find().populate("Doctor").populate("Patient");
        res.status(200).send(appointments);
        
    } catch (error) {
        res.status(500).send(error.message);
    }
});

route.post("/", async (req, res) => {
  console.log( req.body); 
  try {
    const { error } = validateAppointments(req.body);
    if (error) {
      console.log( error.details[0].message);
      return res.status(400).send(error.details[0].message);
    }

    const appointment = new Appointment({
      Doctor: req.body.Doctor,
      Patient: req.body.Patient,
      date: req.body.date,
      status: req.body.status || 'Pending'
    });

    await appointment.save();
    res.status(201).json(appointment);
  } catch (error) {
    res.status(500).send(error.message);
  }
});


route.get('/:id', async(req,res)=>{
    try {

        const appointment= await Appointment.findOne({_id:req.params.id});
        if(!appointment) return res.status(404).send('appointment NOT FOUND!!');
        
        res.status(200).send(appointment);
        
        
    } catch (error) {
        res.status(500).send(error.message);
    }
});


route.get('/user/:userId', async (req, res) => {
  try {
    const userId = req.params.userId;

    const appointments = await Appointment.find({ Patient: userId })
      .populate("Doctor")
      .populate("Patient");

    if (!appointments)
      return res.status(404).send("No appointments found for this user");

    res.status(200).json(appointments);
  } catch (error) {
    res.status(500).send(error.message);
  }
});

route.get('/doctor/:userId', async (req, res) => {
  try {
    const userId = req.params.userId;

    const appointments = await Appointment.find({ Doctor: userId })
      .populate("Doctor")
      .populate("Patient");

    if (!appointments)
      return res.status(404).send("No appointments found for this user");

    res.status(200).json(appointments);
  } catch (error) {
    res.status(500).send(error.message);
  }
});


route.delete('/:id', async (req,res)=>{
    try {
        
        const appointment = await Appointment.findByIdAndDelete({_id:req.params.id});
        if(!appointment) return res.status(404).send('appointment not found!');

        res.status(200).send(appointment);

    } catch (error) {
        res.status(500).send(error.message);
    }
});


route.put('/:id', async(req,res)=>{
    try {
        
        const appointment= await Appointment.findByIdAndUpdate({_id: req.params.id}, { status: req.body.status }, {new:true});
        if(!appointment) return res.status(404).send('appointment not found!');

        res.status(200).send(appointment);

    } catch (error) {
        res.status(500).send(error.message);
    }
});



module.exports= route;