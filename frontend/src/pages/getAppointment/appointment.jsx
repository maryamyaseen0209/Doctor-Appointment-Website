import AppointmentBooking from "../../components/appointment/getAppointment";
import Filter from "../../components/filtering/filter";
import Footer from "../../components/footer/footer";
import Navbar from "../../components/navBar/navBar";

export default function AppointmentPage() {
  return (
    <>
      <Navbar />
      <AppointmentBooking />
      <div>
        <div className="text-center mb-14 flex flex-col">
          <h2 className="text-4xl font-semibold text-gray-900">
            Related Doctors to Book
          </h2>
          <p className="text-gray-600 mt-4 max-w-xl mx-auto">
            Simply browse through our extensive list of trusted doctors.
          </p>
          <div className="p-5 px-12 justify-center content-center">
            <Filter/>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
