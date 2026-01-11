const Joi = require("joi");
const mongoose = require("mongoose");

const doctorSchema = new mongoose.Schema({
  name: {
    type: String,
  },
  email: {
    type: String,
  },
  role: {
    type: String,
    enum: ["doctor", "admin"],
    default: "doctor",
  },
  password: {
    type: String,
  },
  img: {
    type: String,

    default:
      "https://ik.imagekit.io/fac14ggkmb/default-avatar-profile-icon-social-600nw-1906669723.jpg",
  },
  speciality: {
    type: String,
    default: "doctor",
  },
  degree: {
    type: String,
  },
  address: {
    type: String,
  },
  experience: {
    type: String,
  },
  fees: {
    type: String,
  },
  about: {
    type: String,
  },
});

const Doctor = new mongoose.model("doctor", doctorSchema);

function validateDoctor(doctor) {
  const Schema = Joi.object({
    name: Joi.string(),
    email: Joi.string(),
    role: Joi.string(),
    password: Joi.string(),
  });

  return Schema.validate(doctor);
}

module.exports.validateDoctor = validateDoctor;
module.exports.Doctor = Doctor;
