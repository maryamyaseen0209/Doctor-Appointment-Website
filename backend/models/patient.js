const Joi = require("joi");
const mongoose = require("mongoose");

const patientSchema = new mongoose.Schema({
  name: {
    type: String,
  },
  email: {
    type: String,
  },
  role: {
    type: String,
    default: "patient",
  },
  password: {
    type: String,
  },
  img: {
    type: String,

    default:
      "https://ik.imagekit.io/fac14ggkmb/default-avatar-profile-icon-social-600nw-1906669723.jpg"
  },
  birthday:{
    type:String
  },
  gender:{
    type:String
  },
  address:{
    type:String
  },
});

const Patient = new mongoose.model("patient", patientSchema);

function validatePatient(patient) {
  const Schema = Joi.object({
    name: Joi.string(),
    email: Joi.string(),
    role: Joi.string(),
    password: Joi.string(),
  });

  return Schema.validate(patient);
}

module.exports.validatePatient = validatePatient;
module.exports.Patient = Patient;
