import React, { useContext } from "react";
import { ProjectContext } from "../../context/context";
import Sidebar from "../adminSideBar/sidebar";

const DoctorsList = () => {
  const { allDoctors, deleteUser, getAllDoctors } = useContext(ProjectContext);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to remove this doctor?"
    );
    if (!confirmDelete) return;

    await deleteUser("doctor", id);
    getAllDoctors();
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <div className="flex-1 p-8">
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-x-auto">
          {/* Page Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <h1 className="text-3xl font-bold text-gray-800">Doctors List</h1>
            <span className="text-gray-500 font-medium">
              Total Doctors: {allDoctors.length}
            </span>
          </div>

          {/* Table */}
          <table className="min-w-full text-left text-sm divide-y divide-gray-200">
            <thead className="bg-gray-50 text-gray-600 uppercase text-xs">
              <tr>
                <th className="px-6 py-3">Name</th>
                <th className="px-6 py-3">Email</th>
                <th className="px-6 py-3">Specialty</th>
                <th className="px-6 py-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {allDoctors.length === 0 ? (
                <tr>
                  <td
                    colSpan="4"
                    className="px-6 py-16 text-center text-gray-500 font-medium"
                  >
                    No doctors found
                  </td>
                </tr>
              ) : (
                allDoctors.map((doctor) => (
                  <tr
                    key={doctor._id}
                    className="hover:bg-gray-50 transition duration-150"
                  >
                    <td className="px-6 py-4 font-medium text-gray-800">
                      {doctor.name}
                    </td>
                    <td className="px-6 py-4 text-gray-700">{doctor.email}</td>
                    <td className="px-6 py-4 text-gray-600">
                      {doctor.speciality || "N/A"}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button
                        onClick={() => handleDelete(doctor._id)}
                        className="px-3 py-1.5 text-sm font-medium text-red-600 border border-red-300 rounded-lg hover:bg-red-50 hover:border-red-400 transition duration-150"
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

export default DoctorsList;
