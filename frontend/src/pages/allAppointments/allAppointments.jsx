import React, { useContext } from "react";
import { ProjectContext } from "../../context/context";
import Sidebar from "../../components/adminSideBar/sidebar";

const AllAppointments = () => {
  const { allAppointments, deleteAppointment, getAllAppointments } =
    useContext(ProjectContext);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to remove this appointment?"
    );
    if (!confirmDelete) return;

    await deleteAppointment(id);
    getAllAppointments();
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <div className="flex-1 p-8">
        {/* Page Header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            All Appointments
          </h1>
          <span className="text-sm text-gray-500 font-medium">
            Total Appointments: {allAppointments.length}
          </span>
        </div>

        {/* Table Card */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-x-auto">
          <table className="min-w-full text-sm text-left">
            <thead className="bg-gray-50 text-gray-600 uppercase text-xs">
              <tr>
                <th className="px-6 py-4">Doctor</th>
                <th className="px-6 py-4">Patient</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4 text-center">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-200">
              {allAppointments.length === 0 ? (
                <tr>
                  <td
                    colSpan="4"
                    className="px-6 py-16 text-center text-gray-500 font-medium"
                  >
                    No appointments found
                  </td>
                </tr>
              ) : (
                allAppointments.map((appt) => (
                  <tr
                    key={appt._id}
                    className="hover:bg-gray-50 transition duration-150"
                  >
                    <td className="px-6 py-4 font-medium text-gray-800">
                      {appt.Doctor?.name || "Unknown"}
                    </td>
                    <td className="px-6 py-4 text-gray-700">
                      {appt.Patient?.name || "Unknown"}
                    </td>
                    <td className="px-6 py-4 text-gray-600">
                      {formatDate(appt.date)}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button
                        onClick={() => handleDelete(appt._id)}
                        className="px-4 py-1.5 text-sm font-medium text-red-600 border border-red-300 rounded-lg hover:bg-red-50 hover:border-red-400 transition duration-150"
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AllAppointments;
