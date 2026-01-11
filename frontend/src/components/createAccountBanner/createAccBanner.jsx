import React from "react";
import { ArrowRight } from "lucide-react";

export default function CreateAccount() {
  return (
    <section className="bg-[#4E5BFF] min-h-80 text-white rounded-2xl mx-24 my-6 p-2 md:p-16 flex flex-row items-center justify-center ">
      {/* Left Side Text */}
      <div className="max-w-lg">
        <h1 className="text-4xl md:text-5xl font-bold leading-tight">
          Book Appointment <br /> With 100% Trusted <br/> Doctors
        </h1>

        <button className="mt-8 inline-flex items-center bg-white text-[#4E5BFF] font-semibold py-3 px-6 rounded-full shadow-md hover:bg-gray-100 transition">
          Create Account
        </button>
      </div>

      {/* Right Side Doctor Images */}
      <div >
        <img
          src="https://ik.imagekit.io/fac14ggkmb/Concept%20of%20profession,%20young%20female%20doctor%20on%20light%20background-Picsart-BackgroundRemover.jpg"
          alt="doctor 1"
          className="w-150 h-[100%]"
        />
        
      </div>
    </section>
  );
}