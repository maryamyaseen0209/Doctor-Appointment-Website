import React from "react";
import Navbar from "../../components/navBar/navBar";
import HeroSection from "../../components/appointmentSectionForPatients/heroSection";
import Footer from "../../components/footer/footer";
import AllDoctors from "../../components/allDoctors/allDoctors";
import CreateAccount from "../../components/createAccountBanner/createAccBanner";

export default function PatientHome() {
  return (
    <>
      <Navbar />
      <div className="p-4 px-6 bg-gradient-to-br from-blue-50 to-indigo-100 md:px-0 md:mx-0">
        <HeroSection />
        <AllDoctors/>
        <CreateAccount/>
      </div>
      <Footer />
    </>
  );
}
