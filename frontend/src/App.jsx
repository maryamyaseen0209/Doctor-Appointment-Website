import { Routes, Route } from "react-router-dom";
import { ContextProvider } from "./context/context";
import Login from "./components/login/login/login";
import PatientHome from "./pages/homepages/patient-homepage";
import Signup from "./components/signup/signup";
import AuthPage from "./pages/authPage/authPage";
import Footer from "./components/footer/footer";
import AllDoctors from "./components/allDoctors/allDoctors";
import DoctorFiltering from "./pages/doctorFiltering/doctorFiltering";
import UserProfile from "./pages/patientProfile/profile";
import EditUser from "./components/updateForm/updateInfo";
import About from "./pages/about/about";
import Contact from "./pages/contactUs/contactUs";
import AppointmentPage from "./pages/getAppointment/appointment";
import MyAppointments from "./pages/myAppointments/myAppointments";
import Dashboard from "./components/adminDashboard/adminDashboard";
import AddDoctor from "./components/addDoctor/addDoctor";
import DoctorsList from "./components/doctorList/doctorList";
import AllAppointments from "./pages/allAppointments/allAppointments";
import AdminPanel from "./pages/adminPanel/adminPanel";
import Sidebar from "./components/adminSideBar/sidebar";
import DoctorHomepage from "./pages/doctorHomepage/doctor-hp";
import DoctorDashboard from "./components/doctorDashboard/doctorDashboard";
import DoctorAppointments from "./components/doctorAppointments/doctorAppointments";
import Profile from "./components/profile/UserProfile";
import DoctorProfile from "./pages/doctorProfile/doctorProfile";

function App() {
  return (
    <ContextProvider>
      <Routes>
        <Route path="/" element={<AuthPage />} />
        <Route path="/home" element={<PatientHome />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/footer" element={<Footer />} />
        <Route path="/allDoctors" element={<AllDoctors />} />
        <Route path="/filter" element={<DoctorFiltering />} />
        <Route path="/profile" element={<UserProfile />} />
        <Route path="/dProfile" element={<DoctorProfile/>} />
        <Route path="/edit" element={<EditUser />} />
        <Route path="/about" element={<About />} />
        <Route path="/contactUs" element={<Contact />} />
        <Route path="/appointment" element={<AppointmentPage />} />
        <Route path="/myAppointments" element={<MyAppointments />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/add-doctor" element={<AddDoctor />} />
        <Route path="/sidebar" element={<Sidebar />} />
        <Route path="/doctors-list" element={<DoctorsList/>} />
        <Route path="/appointments" element={<AllAppointments />} />
        <Route path="/admin" element={<AdminPanel/>} />
        <Route path="/dhome" element={<DoctorHomepage/>} />
        <Route path="/dDashboard" element={<DoctorDashboard/>} />
        <Route path="/dAppointments" element={<DoctorAppointments/>} />
      </Routes>
    </ContextProvider>
  );
}

export default App;
