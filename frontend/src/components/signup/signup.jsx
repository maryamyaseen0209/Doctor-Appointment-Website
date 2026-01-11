import React, { useState } from "react";
import Navbar from "../navBar/navBar";
import Footer from "../footer/footer";
import { useContext } from "react";
import { ProjectContext } from "../../context/context";
import axios from "axios";

const Signup = () => {
  const [role, setRole] = useState("patient"); 
  const{setLogin, navigate}= useContext(ProjectContext);
  const [name,setName]= useState('');
  const [email,setEmail]= useState('');
  const [password,setPassword]= useState('');

  const handleSignup= async(e)=>{
    e.preventDefault();

    try {
      const user = await axios.post(`http://localhost:4009/${role}/signup`,{name,email,password});

      localStorage.setItem("user",JSON.stringify(user.data));
      setLogin(true);
      navigate('/home');
      
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center py-12 px-4">
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-8 px-10 text-center">
            <h1 className="text-3xl font-bold">Doctor Appointment System</h1>
            <p className="mt-2 text-blue-100">Create an account to get started.</p>
          </div>

          {/* Role Selector */}
          <div className="px-10 pt-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Register as
            </label>
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setRole("patient")}
                className={`py-3 rounded-lg font-medium transition ${
                  role === "patient"
                    ? "bg-blue-600 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                Patient
              </button>
              <button
                type="button"
                onClick={() => setRole("doctor")}
                className={`py-3 rounded-lg font-medium transition ${
                  role === "doctor"
                    ? "bg-blue-600 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                Doctor
              </button>
            </div>
          </div>

          {/* Form */}
          <div className="px-10 py-8">
            <form onSubmit={handleSignup}>
              <div className="mb-5">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter Name"
                  onChange={(e)=>setName(e.target.value)}
                  required
                />
              </div>

              <div className="mb-5">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="you@example.com"
                  onChange={(e)=>setEmail(e.target.value)}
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
                  placeholder="Enter password"
                  onChange={(e)=>setPassword(e.target.value)}
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
              >
                Sign Up
              </button>
            </form>

            {/* Toggle Link */}
            <p className="mt-6 text-center text-gray-600">
              Already have an account?{" "}
              <a href="/login" className="text-blue-600 font-semibold hover:underline">
                Login
              </a>
            </p>
          </div>
        </div>
        
      </div>
      <Footer/>
    </>
  );
};

export default Signup;