import { useContext } from "react";
import { ProjectContext } from "../../context/context";
import Navbar from "../../components/navBar/navBar";
import Filter from "../../components/filtering/filter";
import Footer from "../../components/footer/footer";

export default function DoctorFiltering() {
  const {
    allDoctors,
    showAllDoctors,
    setShowAllDoctors,
    searchSpeciality,
    speciality,
    setSpeciality,
    setSpecificUser,
    navigate
  } = useContext(ProjectContext);

  return (
    <section className="p-4 px-6 bg-gray-100 md:px-0 md:mx-0">
      <Navbar />

      <div className="max-w-7xl my-6 px-6 mx-auto">
        <h2 className="text-lg text-gray-700 mb-8">
          Browse through the doctors specialist.
        </h2>

        <div className="flex gap-10">
          {/* Sidebar Buttons */}
          <div className="w-[30%] flex-shrink-0 space-y-2">
            <button
              className="w-full text-left border border-gray-300 rounded-lg px-4 py-3 hover:bg-blue-50"
              onClick={() => {
                searchSpeciality("General physician");
                setShowAllDoctors(false);
                setSpeciality("General physician");
              }}
            >
              General physician
            </button>

            <button
              className="w-full text-left border border-gray-300 rounded-lg px-4 py-3 hover:bg-blue-50"
              onClick={() => {
                searchSpeciality("Gynecologist");
                setShowAllDoctors(false);
                setSpeciality("Gynecologist");
              }}
            >
              Gynecologist
            </button>

            <button
              className="w-full text-left border border-gray-300 rounded-lg px-4 py-3 hover:bg-blue-50"
              onClick={() => {
                searchSpeciality("Dermatologist");
                setShowAllDoctors(false);
                setSpeciality("Dermatologist");
              }}
            >
              Dermatologist
            </button>

            <button
              className="w-full text-left border border-gray-300 rounded-lg px-4 py-3 hover:bg-blue-50"
              onClick={() => {
                searchSpeciality("Pediatricians");
                setShowAllDoctors(false);
                setSpeciality("Pediatricians");
              }}
            >
              Pediatricians
            </button>

            <button
              className="w-full text-left border border-gray-300 rounded-lg px-4 py-3 hover:bg-blue-50"
              onClick={() => {
                searchSpeciality("Neurologist");
                setShowAllDoctors(false);
                setSpeciality("Neurologist");
              }}
            >
              Neurologist
            </button>

            <button
              className="w-full text-left border border-gray-300 rounded-lg px-4 py-3 hover:bg-blue-50"
              onClick={() => {
                searchSpeciality("Gastroenterologist");
                setShowAllDoctors(false);
                setSpeciality("Gastroenterologist");
              }}
            >
              Gastroenterologist
            </button>
          </div>

          <div className="flex-1">
            {showAllDoctors ? (
              allDoctors.length > 0 ? (
                <div className="flex flex-wrap gap-6">
                  {allDoctors.map((doctor) => (
                    <div
                    key={doctor?._id}
                      className="border border-blue-200 rounded-2xl cursor-pointer overflow-hidden hover:shadow-xl transition hover:shadow-xl transition-transform duration-300 transform hover:-translate-y-2 w-[250px] h-[300px]"
                      onClick={()=>{setSpecificUser(doctor), localStorage.setItem("doctor", JSON.stringify(doctor)),navigate('/appointment');setSpeciality(doctor?.speciality);}}
                    >
                      <div className="bg-blue-50 flex justify-center rounded-t-2xl overflow-hidden h-[60%] w-full">
                        <img
                          src={doctor.img}
                          alt={doctor.name}
                          className="h-full w-full object-fill"
                        />
                      </div>

                      <div className="p-5">
                        <div className="flex items-center gap-2 text-green-500 text-sm mb-2">
                          <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                          Available
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900">
                          {doctor.name}
                        </h3>
                        <p className="text-gray-600 text-sm">
                          {doctor.speciality}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="flex text-gray-900 mt-1 justify-center">
                  No Doctor in Record
                </p>
              )
            ) : (
              <Filter />
            )}
          </div>
        </div>
      </div>

      <Footer />
    </section>
  );
}
