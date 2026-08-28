import { createContext, useState, useEffect } from "react";
import { useAdminApi } from "../hooks/useAdminApi";
import axios from "axios";
import toast from "react-hot-toast";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const { fetchDownloadRequests, fetchUserProfile } = useAdminApi();
  const [user, setUser] = useState(null);
  const [userDetails, setUserDetails] = useState(null);
  const [notificationCount, setNotificationCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [isDownloadPageOpen, setIsDownloadPageOpen] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      setUser(true);
      getUserDetails();
      getDownloadRequests();
    }
    setLoading(false);
  }, []);

  const login = async (token) => {
    localStorage.setItem("token", token);
    axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    setUser(true);
    await getUserDetails();
    await getDownloadRequests();
  };

  const getUserDetails = async () => {
    const response = await fetchUserProfile();
    if (response.success) {
      setUserDetails(response.user);
    } else {
      toast.error(response.message);
    }
  };

  const getDownloadRequests = async () => {
    const response = await fetchDownloadRequests();
    if (response.success) {
      setNotificationCount(
        response.downloadRequests.filter(
          (request) => request.status === "pending"
        ).length
      );
    } else {
      toast.error(response.message);
    }
  };

  const logout = (navigate) => {
    localStorage.removeItem("token");
    delete axios.defaults.headers.common["Authorization"];
    setUser(null);
    setUserDetails(null);
    navigate("/login");
  };

  const isStaff = userDetails?.role === "admin" || userDetails?.role === "teacher";

  return (
    <AuthContext.Provider
      value={{
        user,
        userDetails,
        isStaff,
        loading,
        login,
        notificationCount: isDownloadPageOpen ? 0 : notificationCount,
        logout,
        setIsDownloadPageOpen,
      }}
    >
      {!loading && children}
    </AuthContext.Provider>
  );
};