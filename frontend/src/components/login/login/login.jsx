import React, { useState, useContext } from "react";
import Navbar from "../../navBar/navBar";
import Footer from "../../footer/footer";
import { ProjectContext } from "../../../context/context";
import axios from "axios";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { setLogin, navigate } = useContext(ProjectContext);

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      let res;

      try {
        // Doctor / Admin login
        res = await axios.post("http://localhost:4009/doctor/login", {
          email,
          password,
        });
      } catch {
        // Patient login
        res = await axios.post("http://localhost:4009/patient/login", {
          email,
          password,
        });
      }

      const user = res.data;
      localStorage.setItem("user", JSON.stringify(user));
      setLogin(true);
      
      if (user.role === "admin") navigate("/admin");
      else if (user.role === "doctor") navigate("/dhome");
      else navigate("/home");
    } catch (error) {
      alert(error.response?.data || "Login failed");
    }
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center py-12 px-4">
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-8 px-10 text-center">
            <h1 className="text-3xl font-bold">Doctor Appointment System</h1>
            <p className="mt-2 text-blue-100">
              Welcome back! Please login to continue.
            </p>
          </div>

          <div className="px-10 py-8">
            <form onSubmit={handleLogin}>
              <div className="mb-5">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter email"
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <input
                  type="password"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter Password"
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
              >
                Login
              </button>
            </form>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Login;
