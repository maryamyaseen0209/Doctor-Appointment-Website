
import Footer from "../../components/footer/footer";
import { useContext } from "react";
import { ProjectContext } from "../../context/context";
import DoctorSidebar from "../../components/doctorSidebar/doctorSidebar";

export default function DoctorHomepage() {
  const { user, allAppointments } = useContext(ProjectContext);

  // Filter today's appointments
  const today = new Date().toISOString().split("T")[0];
  const todaysAppointments = allAppointments.filter(
    (appt) => appt.date === today
  );

  return (
    <>
    <div className="flex min-h-screen bg-gray-50">
      <DoctorSidebar />

      <div className="flex-1 flex flex-col p-8 space-y-8">
        {/* Welcome Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-800">
            Welcome, Dr. {user?.name || "Doctor"}
          </h1>
          <span className="text-gray-500 text-sm">
            {new Date().toLocaleDateString()}
          </span>
        </div>

        {/* Quick Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl shadow p-6 border border-gray-200">
            <h2 className="text-sm text-gray-500 uppercase font-medium">
              Total Appointments
            </h2>
            <p className="mt-2 text-2xl font-bold text-gray-800">
              {allAppointments.length}
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow p-6 border border-gray-200">
            <h2 className="text-sm text-gray-500 uppercase font-medium">
              Today's Appointments
            </h2>
            <p className="mt-2 text-2xl font-bold text-gray-800">
              {todaysAppointments.length}
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow p-6 border border-gray-200">
            <h2 className="text-sm text-gray-500 uppercase font-medium">
              Patients
            </h2>
            <p className="mt-2 text-2xl font-bold text-gray-800">
              {new Set(allAppointments.map(a => a.Patient?.name)).size}
            </p>
          </div>
        </div>

        {/* Upcoming Appointments */}
        <div className="bg-white rounded-2xl shadow border border-gray-200 p-6 overflow-x-auto">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Upcoming Appointments
          </h2>
          <table className="min-w-full text-left text-sm divide-y divide-gray-200">
            <thead className="bg-gray-50 text-gray-600 uppercase text-xs">
              <tr>
                <th className="px-6 py-3">Patient</th>
                <th className="px-6 py-3">Date</th>
                <th className="px-6 py-3">Time</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {allAppointments.slice(0, 5).map((appt) => (
                <tr key={appt._id} className="hover:bg-gray-50 transition">
                  <td className="px-6 py-4 font-medium text-gray-800">
                    {appt.Patient?.name || "Unknown"}
                  </td>
                  <td className="px-6 py-4 text-gray-600">{appt.date}</td>
                  <td className="px-6 py-4 text-gray-600">{appt.time || "N/A"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      
    </div>
    <Footer />
    </>
  );
}
