import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ProjectContext } from "../../context/context";

export default function Navbar() {
  const [showDD, setShowDD] = useState(false);
  const navigate = useNavigate();
  const { user } = useContext(ProjectContext);

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <nav className="bg-white/80 backdrop-blur-md shadow-lg sticky top-0 z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between h-16 items-center">
        
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-600 rounded-xl flex items-center justify-center text-white text-2xl font-bold">
            🩺
          </div>
          <span className="text-2xl font-bold text-gray-800">MediBook</span>
        </div>

          <div className="hidden md:flex gap-10">
            <a href="/home" className="text-gray-700 hover:text-blue-600 font-medium transition">
              Home
            </a>
            <a href="/filter" className="text-gray-700 hover:text-blue-600 font-medium transition">
              All Doctors
            </a>
            <a href="/about" className="text-gray-700 hover:text-blue-600 font-medium transition">
              About
            </a>
            <a href="/contactUs" className="text-gray-700 hover:text-blue-600 font-medium transition">
              Contact Us
            </a>
          </div>
    

        {/* Right Side */}
        <div className="flex items-center">
          {user ? (
            <div className="relative">
              <img
                src={user?.img || "/default-avatar.png"}
                alt="Profile"
                className="w-10 h-10 rounded-full ring-2 ring-gray-600 cursor-pointer"
                onClick={() => setShowDD(!showDD)}
              />

              {showDD && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl overflow-hidden">
                  <a
                    href="/profile"
                    className="block px-4 py-3 text-gray-700 hover:bg-blue-50"
                  >
                    My Profile
                  </a>
                  <a
                    href="/appointment"
                    className="block px-4 py-3 text-gray-700 hover:bg-blue-50"
                  >
                    Appointments
                  </a>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-3 text-red-600 hover:bg-red-50"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <a
              href="/signup"
              className="bg-gradient-to-r from-blue-600 to-blue-600 text-white px-6 py-2.5 rounded-xl font-semibold hover:shadow-lg transition transform hover:scale-105"
            >
              Create Account
            </a>
          )}
        </div>
      </div>
    </nav>
  );
}
