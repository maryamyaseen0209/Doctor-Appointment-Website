import React from 'react';
import { useContext } from 'react';
import { ProjectContext } from '../../context/context';
import Sidebar from '../adminSideBar/sidebar';

const Dashboard = () => {
  const { allDoctors, allPatient, allAppointments } = useContext(ProjectContext);

  return (
     <div className="flex">
                <Sidebar />
    <div className="p-6 bg-white rounded-lg shadow">
      <h2 className="text-2xl font-bold mb-4">Dashboard</h2>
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
              <h3 className="text-gray-500 text-sm">Apointments Today</h3>
              <p className="text-3xl font-bold text-purple-600 mt-2">{allAppointments.length}</p>
            </div>
          </div>

    </div>
    </div>
  );
};

export default Dashboard;