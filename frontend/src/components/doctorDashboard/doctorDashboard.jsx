import React, { useContext, useEffect, useState } from "react";
import DoctorSidebar from "../doctorSidebar/doctorSidebar";
import Footer from "../footer/footer";
import { ProjectContext } from "../../context/context";
import axios from "axios";

const DoctorDashboard = () => {
  const { user } = useContext(ProjectContext);
  const [doctorAppointments, setDoctorAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch doctor's appointments from backend
  const getDoctorAppointments = async () => {
    if (!user?._id) return;
    try {
      setLoading(true);
      const res = await axios.get(
        `http://localhost:4009/appointment/doctor/${user._id}`
      );
      setDoctorAppointments(res.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching appointments:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    getDoctorAppointments();
  }, [user]);

  // Stats calculations
  const completedAppointments = doctorAppointments.filter(
    (appt) => appt.status === "Completed"
  );

  const earnings =
    completedAppointments.reduce((sum, appt) => sum + parseInt(user?.fees || 0), 0);

  const uniquePatients = [
    ...new Set(doctorAppointments.map((appt) => appt.Patient?._id))
  ].length;

  // Latest bookings (latest 4)
  const latestBookings = [...doctorAppointments]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 4);

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-64">
        <DoctorSidebar />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col p-8 space-y-8">
        <h2 className="text-3xl font-bold text-gray-800">Dashboard</h2>

        {loading ? (
          <p className="text-center text-gray-500 mt-10">Loading appointments...</p>
        ) : (
          <>
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-4 bg-blue-100 rounded-xl flex items-center shadow-sm">
                <span className="text-2xl mr-3">💵</span>
                <div>
                  <h3 className="text-lg font-medium">Earnings</h3>
                  <p className="text-2xl font-bold">Rs {earnings}</p>
                </div>
              </div>

              <div className="p-4 bg-blue-100 rounded-xl flex items-center shadow-sm">
                <span className="text-2xl mr-3">📅</span>
                <div>
                  <h3 className="text-lg font-medium">Appointments</h3>
                  <p className="text-2xl font-bold">{doctorAppointments.length}</p>
                </div>
              </div>

              <div className="p-4 bg-blue-100 rounded-xl flex items-center shadow-sm">
                <span className="text-2xl mr-3">👥</span>
                <div>
                  <h3 className="text-lg font-medium">Patients</h3>
                  <p className="text-2xl font-bold">{uniquePatients}</p>
                </div>
              </div>
            </div>

            {/* Latest Bookings */}
            <div className="bg-white rounded-2xl shadow border border-gray-200 p-6">
              <h3 className="text-xl font-semibold mb-4">Latest Bookings</h3>
              {latestBookings.length === 0 ? (
                <p className="text-gray-500">No bookings yet</p>
              ) : (
                <div className="space-y-4">
                  {latestBookings.map((appt) => (
                    <div
                      key={appt._id}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-lg shadow-sm"
                    >
                      <div className="flex items-center">
                        <img
                          src={appt.Patient?.img || "default-avatar.jpg"}
                          alt="patient"
                          className="w-12 h-12 rounded-full mr-3"
                        />
                        <div>
                          <p className="font-semibold text-gray-800">
                            {appt.Patient?.name || "Unknown"}
                          </p>
                          <p className="text-sm text-gray-500">
                            Booking on {new Date(appt.date).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <span
                        className={`font-bold px-2 py-1 rounded-full text-sm ${
                          appt.status === "Completed"
                            ? "bg-green-100 text-green-800"
                            : appt.status === "Cancelled"
                            ? "bg-red-100 text-red-800"
                            : "bg-yellow-100 text-yellow-800"
                        }`}
                      >
                        {appt.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}

        <Footer />
      </div>
    </div>
  );
};

export default DoctorDashboard;
