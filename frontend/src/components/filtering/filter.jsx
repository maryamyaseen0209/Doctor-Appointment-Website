import { useContext } from "react";
import { ProjectContext } from "../../context/context";

export default function Filter() {
  const { specialityDoctors,setSpecificUser,navigate} = useContext(ProjectContext);

  return (
    <div className="flex flex-wrap gap-8">
      {(specialityDoctors.length>0)?specialityDoctors.map((item) => (
        <div
        key={item?._id}
          className="border border-blue-200 rounded-2xl cursor-pointer overflow-hidden hover:shadow-xl transition hover:shadow-xl transition-transform duration-300 transform hover:-translate-y-2 w-[250px] h-[300px]"
          onClick={()=>{setSpecificUser(item),localStorage.setItem("doctor", JSON.stringify(doctor)),navigate('/appointment');setSpeciality(doctor?.speciality);}}
            >
        
           <div className="bg-blue-50 flex justify-center rounded-t-2xl overflow-hidden h-[60%] w-full">
              <img
                src={item.img}
                alt={item.name}
                className="h-full w-full object-fill"
              />
            </div>

          <div className="p-5">
            <div className="flex items-center gap-2 text-green-500 text-sm mb-2">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              Available
            </div>

            <h3 className="text-lg font-semibold text-gray-900">
              {item?.name}
            </h3>
            <p className="text-gray-600 text-sm">{item?.speciality}</p>
          </div>
        </div>
      )):<p>No Record...</p>}
    </div>
  );
}
