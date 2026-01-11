import React from 'react';
import { Link } from 'react-router-dom';
import { useContext } from 'react';
import { ProjectContext } from '../../context/context';

const Sidebar = () => {
  const { setLogin, navigate } = useContext(ProjectContext);

  const handleLogout = () => {
    localStorage.removeItem('user');
    setLogin(false);
    navigate('/login');
  };

  return (
    <div className="w-64 h-screen bg-white border-r border-gray-200">
      <div className="p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-blue-600">PreScripto</h1>
        <button className="bg-blue-500 cursor-pointer text-white px-4 py-2 rounded-full" onClick={handleLogout}>
          Logout
        </button>
      </div>
      <nav className="mt-4">
        <ul>
          <li>
            <Link to="/dashboard" className="block p-4 hover:bg-purple-100 flex items-center">
              <span className="mr-2">🏠</span> Dashboard
            </Link>
          </li>
          <li>
            <Link to="/appointments" className="block p-4 hover:bg-purple-100 flex items-center">
              <span className="mr-2">📅</span> Appointments
            </Link>
          </li>
          <li>
            <Link to="/add-doctor" className="block p-4 hover:bg-purple-100 flex items-center">
              <span className="mr-2">➕</span> Add Doctor
            </Link>
          </li>
          <li>
            <Link to="/doctors-list" className="block p-4 hover:bg-purple-100 flex items-center">
              <span className="mr-2">👥</span> Doctors List
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default Sidebar;