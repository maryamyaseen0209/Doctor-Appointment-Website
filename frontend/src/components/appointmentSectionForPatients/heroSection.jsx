import React from "react";
import { ArrowRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="bg-[#4E5BFF] min-h-80 text-white rounded-2xl mx-24 my-6 p-10 md:p-16 flex flex-col md:flex-row items-center justify-between gap-10">
      {/* Left Side Text */}
      <div className="max-w-lg">
        <h1 className="text-4xl md:text-5xl font-bold leading-tight">
          Book Appointment <br /> With Trusted Doctors
        </h1>

        <div className="flex items-center gap-3 mt-6">
          {/* Small circular user images */}
          <div className="flex -space-x-3">
            <img
              src="https://ik.imagekit.io/fac14ggkmb/30s%20businesswoman%20in%20white%20background%20_%20Premium%20AI-generated%20PSD.jpg"
              alt="user"
              className="w-15 h-10 rounded-full border-2 border-white"
            />
            <img
              src="https://ik.imagekit.io/fac14ggkmb/Designx4u%20Author%20Portfolio%20_%20Freepik.jpg"
              alt="user"
              className="w-15 h-10 rounded-full border-2 border-white"
            />
            <img
              src="https://ik.imagekit.io/fac14ggkmb/Erfolg.jpg"
              alt="user"
              className="w-15 h-10 rounded-full border-2 border-white"
            />
          </div>

          <p className="text-sm md:text-base leading-snug">
            Simply browse through our extensive list of trusted doctors,
            schedule your appointment hassle-free.
          </p>
        </div>

        <button className="mt-8 inline-flex items-center bg-white text-[#4E5BFF] font-semibold py-3 px-6 rounded-full shadow-md hover:bg-gray-100 transition">
          Book appointment <ArrowRight className="ml-2 w-4 h-4" />
        </button>
      </div>

      {/* Right Side Doctor Images */}
      <div className="tems-end ">
        <img
          src="https://ik.imagekit.io/fac14ggkmb/Adobe%20Express%20-%20file.png"
          alt="doctor 1"
          className="w-150 h-[100%]"
        />
        
      </div>
    </section>
  );
}
