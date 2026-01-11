const express = require('express');
const cors = require('cors');
const doctor = require('./routes/Doctor');
const patient = require('./routes/Patient');
const appointment = require('./routes/Appointment');

require('./connection/connection');

const app= express();
app.use(express.json());
app.use(cors())
app.use('/doctor', doctor);
app.use('/patient', patient);
app.use('/appointment', appointment);

const port = process.env.PORT || 4009;
app.listen(port, () => {
  console.log(`Listening at port ${port}...`);
});
