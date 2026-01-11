const mongoose = require("mongoose");

mongoose
  .connect("mongodb://localhost/doctor-patient")
  .then(() => console.log("Connected to Mongoodb"))
  .catch((err) => console.log("Could not connect with mongoDB"));
