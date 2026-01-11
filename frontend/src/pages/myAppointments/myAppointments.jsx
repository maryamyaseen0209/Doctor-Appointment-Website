import { useContext, useEffect, useState } from "react";
import Navbar from "../../components/navBar/navBar";
import { ProjectContext } from "../../context/context";
import axios from "axios";

export default function MyAppointments() {
  const { user,navigate } = useContext(ProjectContext);
  const [appointments, setAppointments] = useState([]);

  const fetchUserAppointments = async () => {
    try {
      const id = user?._id;
      const res = await axios.get(
        `http://localhost:4009/appointment/user/${id}`
      );
      setAppointments(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchUserAppointments();
  }, []);

  const handleCancellation = async (appointmentId) => {
    try {
      await axios.delete(`http://localhost:4009/appointment/${appointmentId}`);
      navigate('/myAppintments');
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <Navbar />

      <div className="max-w-6xl mx-auto px-6 py-10">
        <h2 className="text-2xl font-semibold text-gray-800 mb-2">
          My appointments
        </h2>
        <hr className="mb-8 border-gray-200" />

        {appointments.length === 0 && (
          <p className="text-gray-600">No appointments found.</p>
        )}

        {appointments.map((appointment) => (
          <div
            key={appointment._id}
            className="flex flex-col md:flex-row items-start md:items-center justify-between bg-white border border-gray-200 rounded-xl shadow-sm p-6 gap-6 mb-6"
          >
            <div className="flex items-start gap-6">
              <img
                src={appointment?.Doctor?.img}
                alt="Doctor"
                className="w-32 h-40 object-cover rounded-lg"
              />

              <div>
                <h3 className="text-xl font-semibold text-gray-800">
                  {appointment?.Doctor?.name}
                </h3>

                <p className="text-gray-600 text-sm mb-2">
                  {appointment?.Doctor?.speciality}
                </p>

                <p className="text-gray-800 text-sm">
                  <span className="font-semibold">Address:</span>
                </p>
                <p className="text-gray-600 text-sm leading-snug">
                  {appointment?.doctor?.address || "Not available"}
                </p>

                <p className="text-gray-800 text-sm mt-3">
                  <span className="font-semibold">Date & Time:</span>{" "}
                  {appointment?.date}
                </p>
              </div>
            </div>

            {/* Right Buttons */}
            <div className="flex flex-col gap-3 w-full md:w-auto">
              <button className="border border-gray-300 rounded-lg px-6 py-2 text-gray-700 font-medium hover:bg-gray-100 transition">
                Pay Online
              </button>

              <button
                onClick={() => handleCancellation(appointment._id)}
                className="border border-red-300 text-red-600 rounded-lg px-6 py-2 font-medium hover:bg-red-50 transition"
              >
                Cancel appointment
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
