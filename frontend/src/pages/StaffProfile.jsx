import { useEffect, useState } from "react";
import { useUserApi } from "../hooks/useUserApi";
import waveGif from "../assets/wave_hand.gif";
import { FaUserCircle, FaSadTear } from "react-icons/fa";
import toast from "react-hot-toast";
import LoadingSpinner from "../components/LoadingSpinner";
import API_URL from "../config";

const StaffProfile = () => {
  const { fetchUserProfile } = useUserApi();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getUserProfile = async () => {
      setLoading(true);
      const response = await fetchUserProfile();
      if (response.success) {
        setUser(response.user);
      } else {
        toast.error(response.message);
      }
      setLoading(false);
    };
    getUserProfile();
  }, []);

  return (
    <div className="flex flex-col items-center justify-center w-full min-h-full p-4 sm:p-10">
      {loading ? (
        <div className="flex justify-center items-center h-[60vh]">
          <LoadingSpinner />
        </div>
      ) : user ? (
        <div className="p-8 bg-white rounded-lg shadow-lg w-full max-w-md">
          {user.profilePicture ? (
            <img
              src={`${API_URL}${user.profilePicture}`}
              alt="Profile Picture"
              className="w-28 h-28 rounded-full mx-auto object-cover border-4 border-blue-400"
            />
          ) : (
            <FaUserCircle className="text-7xl text-gray-500 mx-auto" />
          )}

          <h1 className="text-2xl font-bold mt-4 flex items-center justify-center">
            Hello, {user.name}!
            <img
              src={waveGif}
              alt="Wave Hand Animation"
              className="ml-2 w-10 h-10 mb-2"
            />
          </h1>
          <p className="text-center text-gray-600 mt-2">
            <span className="font-semibold">
              {user.role === "user"
                ? "Student"
                : user.role === "teacher"
                ? "Teacher"
                : "Administrator"}{" "}
              account
            </span>
          </p>
          <p className="text-center text-gray-500">{user.email}</p>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center h-[60vh] text-gray-600">
          <FaSadTear className="text-5xl mb-2" />
          <p className="text-xl">No user data found</p>
        </div>
      )}
    </div>
  );
};

export default StaffProfile;