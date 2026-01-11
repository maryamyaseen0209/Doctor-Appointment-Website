const Joi = require("joi");
const mongoose = require("mongoose");

const appointmentSchema = new mongoose.Schema({
  Patient: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "patient",
  },
  Doctor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "doctor",
  },
  date: {
    type: String,
    default: Date.now(),
  },
  status: {
    type: String,
    default: "Pending"},
});

const Appointment = new mongoose.model("appointment", appointmentSchema);

function validateAppointments(appointment) {
  const schema = Joi.object({
    Doctor: Joi.string().required(),
    Patient: Joi.string().required(),
  });

  return schema.validate(appointment);
}

module.exports.validateAppointments = validateAppointments;
module.exports.Appointment = Appointment;
