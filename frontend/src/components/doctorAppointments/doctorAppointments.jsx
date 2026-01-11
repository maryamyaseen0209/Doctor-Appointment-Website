import React, { useContext } from "react";
import Footer from "../footer/footer";
import { ProjectContext } from "../../context/context";
import DoctorSidebar from "../doctorSidebar/doctorSidebar";
import axios from "axios";

import { useEffect } from "react";

const DoctorAppointments = () => {
  const { user, doctorAppointments, getDoctorAppointments, updateAppointment } =
    useContext(ProjectContext);

  useEffect(() => {
    if (user?._id) {
      getDoctorAppointments(user._id);
    }
  }, [user]);

  

  const handleUpdateStatus = async (id, newStatus) => {
    await updateAppointment(id, { status: newStatus });
    getDoctorAppointments(user._id);
  };

  return (
    <>
      <div className="flex min-h-screen bg-gray-50">
        <div className="w-64">
          <DoctorSidebar />
        </div>

        {/* Main Content */}
        <div className="flex-1 p-8 flex flex-col space-y-8">
          <h2 className="text-3xl font-bold text-gray-800">Appointments</h2>

          <div className="bg-white rounded-2xl shadow border border-gray-200 overflow-x-auto">
            <table className="min-w-full text-left divide-y divide-gray-200">
              <thead className="bg-gray-50 text-gray-600 uppercase text-xs">
                <tr>
                  <th className="px-6 py-3">Patient</th>
                  <th className="px-6 py-3">Date</th>
                  <th className="px-6 py-3">Status</th>
                  <th className="px-6 py-3 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {doctorAppointments.length === 0 ? (
                  <tr>
                    <td
                      colSpan="4"
                      className="px-6 py-16 text-center text-gray-500 font-medium"
                    >
                      No appointments found
                    </td>
                  </tr>
                ) : (
                  doctorAppointments.map((appt) => (
                    <tr
                      key={appt._id}
                      className="hover:bg-gray-50 transition duration-150"
                    >
                      <td className="px-6 py-4 font-medium text-gray-800">
                        {appt.Patient?.name || "Unknown"}
                      </td>
                      <td className="px-6 py-4 text-gray-600">
                        {new Date(appt.date).toLocaleString()}
                      </td>
                      <td className="px-6 py-4 font-medium">
                        <span
                          className={`px-2 py-1 rounded-full text-sm font-semibold ${
                            appt.status === "Pending"
                              ? "bg-yellow-100 text-yellow-800"
                              : appt.status === "Confirmed"
                              ? "bg-blue-100 text-blue-800"
                              : appt.status === "Completed"
                              ? "bg-green-100 text-green-800"
                              : "bg-red-100 text-red-800"
                          }`}
                        >
                          {appt.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-center flex justify-center space-x-2">
                        {appt.status === "Pending" && (
                          <>
                            <button
                              onClick={() =>
                                handleUpdateStatus(appt._id, "Confirmed")
                              }
                              className="px-3 py-1 rounded bg-blue-500 text-white text-sm font-medium hover:bg-blue-600 transition"
                            >
                              Accept
                            </button>
                            <button
                              onClick={() =>
                                handleUpdateStatus(appt._id, "Cancelled")
                              }
                              className="px-3 py-1 rounded bg-red-500 text-white text-sm font-medium hover:bg-red-600 transition"
                            >
                              Cancel
                            </button>
                          </>
                        )}
                        {appt.status === "Confirmed" && (
                          <button
                            onClick={() =>
                              handleUpdateStatus(appt._id, "Completed")
                            }
                            className="px-3 py-1 rounded bg-green-500 text-white text-sm font-medium hover:bg-green-600 transition"
                          >
                            Complete
                          </button>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default DoctorAppointments;
