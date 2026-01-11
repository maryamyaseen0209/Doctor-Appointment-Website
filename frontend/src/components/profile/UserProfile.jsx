import { ProjectContext } from "../../context/context";
import { useContext } from "react";

export default function Profile() {
    const {user, navigate} = useContext(ProjectContext);
  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Main Card */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-200">
          <div className="bg-blue-500 h-40 relative">
            <div className="absolute -bottom-16 left-8">
              <div className="w-36 h-36 rounded-full border-4 border-white bg-white p-1.5 shadow-2xl">
                <div className="w-full h-full rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
                  {user.img ? (
                    <img
                      src={user.img}
                      alt="user"
                      className="w-full h-full object-cover rounded-full"
                    />
                  ) : (
                    <svg
                      className="w-20 h-20 text-gray-800"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                    </svg>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="pt-20 px-8 pb-10">
            <h1 className="text-3xl font-bold text-gray-800 mb-1">
              {user.name}
            </h1>
            <p className="text-gray-500">{user.email}</p>

            <div className="my-10 space-y-10">
              <div>
                <h2 className="text-xl font-semibold text-gray-800 mb-4 pb-2 border-b border-gray-200">
                  Contact Information
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Email id</p>
                    <p className="font-medium text-gray-600">
                      {user?.email ? user?.email : "Edit to add email"}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-gray-500 mb-1">Phone</p>
                    <p className="font-medium text-gray-600">
                      {user?.phone ? user?.phone : "000000000"}
                    </p>
                  </div>

                  <div className="md:col-span-2">
                    <p className="text-sm text-gray-500 mb-1">Address</p>
                    <p className="font-medium text-gray-600">
                      {user?.address ? user?.address : "Edit to add Address"}
                    </p>
                  </div>
                </div>
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-800 mb-4 pb-2 border-b border-gray-200">
                  Basic Information
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Gender</p>
                    <p className="font-medium text-gray-600">
                      {user?.gender ? user?.gender : "Not Selected"}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-gray-500 mb-1">Birthday</p>
                    <p className="font-medium text-gray-600">
                      {user?.birthday ? user?.birthday : "Not Selected"}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                className="px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-full shadow-lg transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-indigo-300"
                onClick={() => navigate("/edit")}
              >
                Edit user
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
