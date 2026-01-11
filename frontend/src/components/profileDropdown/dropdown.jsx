import { useContext } from "react";
import { ProjectContext } from "../../context/context";


export default function Profile(){
    const {navigate, setLogin, setShowDD} = useContext(ProjectContext);
    return(
        <div className="bg-gray-600 flex flex-col gap-6 p-4 h-[130px] w-[150px] text-[1.1rem] text-center justify-center items-center relative top-11 left-6 rounded-[10px]">

            <p className="cursor-pointer hover:underliner-white" onClick={() => navigate('/profile')}><b>My Profile</b></p>
            <p className="cursor-pointer hover:text-red" onClick={() => {navigate('/login');  setLogin(false); setShowDD(false);}}><b>Logout</b></p>

        </div>
    )
}