import DoctorSidebar from "../../components/doctorSidebar/doctorSidebar";
import Footer from "../../components/footer/footer";
import Profile from "../../components/profile/UserProfile";

export default function DoctorProfile() {
  return (
    <div className="flex min-h-screen bg-gray-50">
    
      <div className="w-64">
        <DoctorSidebar />
      </div>

      <div className="flex-1 flex flex-col p-8 space-y-8">
        <Profile />
        <Footer />
      </div>
    </div>
  );
}
