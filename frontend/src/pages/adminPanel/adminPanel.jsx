import Footer from "../../components/footer/footer";
import Sidebar from "../../components/adminSideBar/sidebar";
import { useContext } from "react";
import { ProjectContext } from "../../context/context";

export default function AdminPanel() {
    const { allDoctors, allPatient, allAppointments } = useContext(ProjectContext);
  return (
    <>
      <div className="flex min-h-screen bg-gray-50">
        {/* Left Sidebar */}
        <Sidebar />

        {/* Right Content */}
        <div className="flex-1 p-8">
          {/* Header */}
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Admin Dashboard
          </h1>
          <p className="text-gray-600 mb-8">
            Manage doctors, appointments and system activity
          </p>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="bg-white p-6 rounded-xl shadow-sm border">
              <h3 className="text-gray-500 text-sm">Total Doctors</h3>
              <p className="text-3xl font-bold text-indigo-600 mt-2">{allDoctors.length}</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border">
              <h3 className="text-gray-500 text-sm">Total Patients</h3>
              <p className="text-3xl font-bold text-green-600 mt-2">{allPatient.length}</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border">
              <h3 className="text-gray-500 text-sm">Appointments Today</h3>
              <p className="text-3xl font-bold text-purple-600 mt-2">{allAppointments.length}</p>
            </div>
          </div>

          {/* Welcome Card */}
          <div className="bg-white border rounded-xl p-8 shadow-sm">
            <h2 className="text-xl font-semibold text-gray-800 mb-2">
              Welcome, Admin 👋
            </h2>
            <p className="text-gray-600 leading-relaxed">
              From here, you can manage doctors, view appointments,
              add new doctors and monitor system activity.  
              Use the sidebar to navigate through admin features.
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
