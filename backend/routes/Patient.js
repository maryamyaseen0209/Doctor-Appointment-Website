const bcrypt = require('bcrypt');
const express= require('express');
const { validatePatient, Patient } = require('../models/patient');

const route= express.Router();




route.post('/signup', async (req,res)=>{
    try {
        const response= validatePatient(req.body);
        if(response.error) return res.status(400).send(response.error.details[0].message);

        const existingPatient= await Patient.findOne({email: req.body.email});
        if(existingPatient) return res.status(400).send('Use already exists!!');

        const hashPassword= await bcrypt.hash(req.body.password, 10);

        const patient= new Patient({
            name: req.body.name,
            email: req.body.email,
            password: hashPassword
        });
        await patient.save();
        res.status(200).send(patient);

    } catch (error) {
        res.status(500).send(error.message);
    }
});


route.post('/login', async(req,res)=>{

   try {
     const patient= await Patient.findOne({email: req.body.email});
    if (!patient) {
      const admin = await Doctor.findOne({ email: req.body.email });
      if (!admin) return res.status(404).send("User not found");
      const validatePassword = await bcrypt.compare(
        req.body.password,
        admin.password
      );
      if (!validatePassword) return res.status(400).send("Invalid Doctor!!");
      res.status(200).send(admin);
    }

    const validatePassword= await bcrypt.compare(req.body.password, patient.password);
    if(!validatePassword) return res.status(400).send('Invalid Patient!!');

    res.status(200).send(patient)
   } catch (error) {
    res.status(500).send(error.message);
   }

});

route.get('/',async(req,res)=>{
    try {
        const patients= await Patient.find();
        res.status(200).send(patients);
        
    } catch (error) {
        res.status(500).send(error.message);
    }
});

route.get('/:id', async(req,res)=>{
    try {

        const patient= await Patient.findOne({_id:req.params.id});
        if(!patient) return res.status(404).send('Patient NOT FOUND!!');
        
        res.status(200).send(patient);
        
        
    } catch (error) {
        res.status(500).send(error.message);
    }
});

route.delete('/:id', async (req,res)=>{
    try {
        
        const patient = await Patient.findByIdAndDelete({_id:req.params.id});
        if(!patient) return res.status(404).send('Patient not found!');

        res.status(200).send(patient);

    } catch (error) {
        res.status(500).send(error.message);
    }
});


route.put('/:id', async(req,res)=>{
    try {
        
        const patient= await Patient.findByIdAndUpdate({_id: req.params.id}, req.body, {new:true});
        if(!patient) return res.status(404).send('Patient not found!');

        res.status(200).send(patient);

    } catch (error) {
        res.status(500).send(error.message);
    }
});



module.exports= route;