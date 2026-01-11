import { createContext } from "react";
import { useContext } from "react";
import { useState } from "react";
import axios from "axios";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export const ProjectContext = createContext();

export function ContextProvider({ children }) {
  const [allDoctors, setAllDoctors] = useState([]);
  const [allPatient, setAllPatient] = useState([]);
  const [allAppointments, setAllAppointments] = useState([]);

  const navigate = useNavigate();
  const [login, setLogin] = useState(false);
  const [showDD, setShowDD] = useState(false);

  const [showAllDoctors, setShowAllDoctors] = useState(true);

  const getAllDoctors = async () => {
    try {
      const doctors = await axios.get(`http://localhost:4009/doctor`);
      setAllDoctors(doctors.data);
    } catch (error) {
      console.log(error);
    }
  };

  const updateUser = async (role, id, data) => {
    try {
      const response = await axios.put(
        `http://localhost:4009/${role}/${id}`,
        data
      );
    } catch (error) {
      console.log(error);
    }
  };

  const deleteUser = async (role, id) => {
    try {
      axios.delete(`http://localhost:4009/${role}/${id}`);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchPatients = async () => {
    try {
      const patients = await axios.get(`http://localhost:4009/patient`);
      setAllPatient(patients.data);
    } catch (error) {
      console.log(error);
    }
  };

  const getAllAppointments = async () => {
    try {
      const appointments = await axios.get(`http://localhost:4009/appointment`);
      setAllAppointments(appointments.data);
    } catch (error) {
      console.log(error);
    }
  };

  const deleteAppointment = async (id) => {
    try {
      axios.delete(`http://localhost:4009/appointment/${id}`);
    } catch (error) {
      console.log(error);
    }
  };

  const [specificUser, setSpecificUser] = useState([]);


  useEffect(() => {
    getAllDoctors();
  }, []);

  useEffect(() => {
    fetchPatients();
  }, []);

  useEffect(() => {
    getAllAppointments();
  }, []);

  const userString = localStorage.getItem("user");
  const user = userString ? JSON.parse(userString) : null;

  const appointmentString = localStorage.getItem("appointments");
  const appointments = appointmentString ? JSON.parse(appointmentString) : null;

  const [specialityDoctors, setSpecialityDoctors] = useState([]);
  const [Speciality, setSpeciality] = useState("");
  const searchSpeciality = async (speciality) => {
    try {
      if (Speciality === speciality) {
        setShowAllDoctors(true);
      } else {
        const doctors = await axios.get(
          `http://localhost:4009/doctor/speciality/${speciality}`
        );
        setSpecialityDoctors(doctors.data);
        setShowAllDoctors(false);
        setSpeciality(speciality);
      }
    } catch (error) {
      console.log(error);
    }
  };


  const [doctorAppointments, setDoctorAppointments] = useState([]);
  const getDoctorAppointments = async (doctorId) => {
    try {
      const appointments = await axios.get(`http://localhost:4009/appointment/doctor/${doctorId}`);
      setDoctorAppointments(appointments.data);
    } catch (error) {
      console.log(error);
    }
  };

  const updateAppointment= async (id,stat) => {
    await axios.put(`http://localhost:4009/appointment/${id}`, stat);
  };

  return (
    <ProjectContext.Provider
      value={{
        allDoctors,
        doctorAppointments,
        updateAppointment,
        getDoctorAppointments,
        updateUser,
        deleteUser,
        allPatient,
        allAppointments,
        deleteAppointment,
        user,
        appointments,
        login,
        setLogin,
        showDD,
        setShowDD,
        navigate,
        Speciality,
        setSpeciality,
        showAllDoctors,
        setShowAllDoctors,
        searchSpeciality,
        specialityDoctors,
        specificUser,
        setSpecificUser
      }}
    >
      {children}
    </ProjectContext.Provider>
  );
}
