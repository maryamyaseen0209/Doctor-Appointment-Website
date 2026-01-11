import { useContext, useState } from "react";
import { ProjectContext } from "../../context/context";
import axios from "axios";

export default function AppointmentBooking() {
  const { user, navigate } = useContext(ProjectContext);

  const [selectedDay, setSelectedDay] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);

  const specificDoctorString = localStorage.getItem("doctor");
  const SpecificDoctor = specificDoctorString?JSON.parse(specificDoctorString):null;

  const handleSubmit = async (e) => {
    e.preventDefault();


    const data = {
      Doctor: SpecificDoctor.id,
      Patient: user.id, 
      date: {
        day: selectedDay,
        time: selectedTime,
      },
    };

    try {
      const res = await axios.post(
        `http://localhost:4009/appointment`,
        {
            Doctor: SpecificDoctor?._id,
            Patient:user?._id,
        }
        
      );
      localStorage.removeItem("doctor");
      console.log("✅ Appointment created:", res.data);
      navigate("/myAppointments");
    } catch (error) {
      console.error("❌ Error creating appointment:", user);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      {/* Top Card */}
      <div className="flex gap-8 border rounded-xl p-6">
        {/* Left Image */}
        <div className="w-[280px] h-[320px] bg-gray-500 rounded-xl flex items-center justify-center">
          <img
            src={SpecificDoctor?.img}
            alt="Doctor"
            className="h-full object-cover rounded-xl"
          />
        </div>

        {/* Right Content */}
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <h2 className="text-3xl font-semibold text-gray-900">
              {SpecificDoctor?.name}
            </h2>
            <span className="bg-blue-600 text-white text-xs px-2 py-1 rounded-full">
              ✔
            </span>
          </div>

          <p className="text-gray-600 mt-2">
            {SpecificDoctor?.speciality}
            <span className="ml-3 border px-3 py-1 rounded-full text-sm">
              {SpecificDoctor?.Experience}
            </span>
          </p>

          <div className="mt-6">
            <h4 className="font-semibold text-lg mb-2 flex items-center gap-1">
              About <span className="text-gray-400">ⓘ</span>
            </h4>
            <p className="text-gray-600 leading-relaxed">
              {SpecificDoctor?.about}
            </p>
          </div>

          <p className="mt-6 font-semibold text-gray-900">
            Appointment fee:{" "}
            <span className="font-bold">{SpecificDoctor?.fee}</span>
          </p>
        </div>
      </div>

      {/* FORM START */}
      <form onSubmit={handleSubmit} className="mt-12">
        <h3 className="text-xl font-semibold mb-6">Booking slots</h3>

        {/* Days */}
        <div className="flex gap-4 mb-8">
          {[
            {},
            { day: "SAT", date: "10" },
            { day: "SUN", date: "11" },
            { day: "MON", date: "12" },
            { day: "TUE", date: "13" },
            { day: "WED", date: "14" },
            { day: "THU", date: "15" },
            { day: "FRI", date: "16" },
          ].map((item, i) => (
            <button
            key={i} 
              type="button"
              onClick={() => setSelectedDay(i)}
              className={`w-16 h-20 rounded-full flex flex-col items-center justify-center text-sm font-medium border transition
                ${
                  selectedDay === i
                    ? "bg-indigo-500 text-white border-indigo-500"
                    : "text-gray-700 hover:border-indigo-400"
                }`}
            >
              <span>{item.day}</span>
              <span className="text-lg font-semibold">{item.date}</span>
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-4 mb-10">
          {["17:30", "18:00", "18:30", "19:00", "19:30", "20:00", "20:30"].map(
            (time, i) => (
              <button
              key={i} 
                type="button"
                onClick={() => setSelectedTime(time)}
                className={`px-6 py-2 rounded-full border text-sm transition
                ${
                  selectedTime === time
                    ? "bg-indigo-500 text-white border-indigo-500"
                    : "text-gray-600 hover:border-indigo-400"
                }`}
              >
                {time}
              </button>
            )
          )}
        </div>

        <button
          type="submit"
          disabled={!selectedDay || !selectedTime}
          className="w-[30%] h-[3rem] bg-indigo-500 cursor-pointer disabled:bg-indigo-300 text-center justify-center text-white py-1 rounded-full text-lg font-semibold"
          onClick={() => navigate("/myAppointments")}
        >
          Book an appointment
        </button>
      </form>
    </div>
  );
}
