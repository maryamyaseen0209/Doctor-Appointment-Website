import React, { useContext } from "react";
import { ProjectContext } from "../../context/context";

const AllDoctors = () => {
  const { allDoctors, navigate,setSpecificUser,setSpeciality} = useContext(ProjectContext);

  return (
    <div className="bg-white py-12">
      <div className="text-center mb-14">
        <h2 className="text-4xl font-semibold text-gray-900">
          Top Doctors to Book
        </h2>
        <p className="text-gray-600 mt-4 max-w-xl mx-auto">
          Simply browse through our extensive list of trusted doctors.
        </p>
      </div>

      {allDoctors.length > 0 ? (
        <div className="flex flex-row flex-wrap justify-center gap-6 px-6 md:px-16">
          {allDoctors.map((doctor) => (
            <div
            key={doctor?._id}
              className="border border-blue-200 w-[20%] h-[20rem] cursor-pointer rounded-2xl overflow-hidden hover:shadow-xl transition hover:shadow-xl transition-transform duration-300 transform hover:-translate-y-2"
             onClick={()=>{setSpecificUser(doctor);localStorage.setItem("doctor", JSON.stringify(doctor));navigate('/appointment');setSpeciality(doctor?.speciality);}}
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
                <p className="text-gray-600 text-sm">{doctor.speciality}</p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="flex text-gray-900 mt-1 justify-center">
          No Doctor in Record
        </p>
      )}
    </div>
  );
};

export default AllDoctors;
