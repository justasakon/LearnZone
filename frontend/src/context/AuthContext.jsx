import { createContext, useState, useEffect } from "react";
import { useUserApi } from "../hooks/useUserApi";
import axios from "axios";
import toast from "react-hot-toast";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const { fetchUserProfile, fetchDownloadRequests, fetchAllDownloadRequests } =
    useUserApi();
  const [user, setUser] = useState(null);
  const [userDetails, setUserDetails] = useState(null);
  const [downloadRequests, setDownloadRequests] = useState([]);
  const [notificationCount, setNotificationCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      setUser(true);
      getUserDetails()
        .then((account) => {
          if (account) return getDownloadRequests(account);
        })
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  const isStaff =
    userDetails?.role === "admin" || userDetails?.role === "teacher";

  const getUserDetails = async () => {
    const response = await fetchUserProfile();
    if (response.success) {
      setUserDetails(response.user);
      return response.user;
    } else {
      toast.error(response.message);
    }
    return null;
  };

  const getDownloadRequests = async (account = userDetails) => {
    const staffUser = account && (account.role === "admin" || account.role === "teacher");
    const response = staffUser
      ? await fetchAllDownloadRequests()
      : await fetchDownloadRequests();
    if (response.success) {
      setDownloadRequests(response.downloadRequests);
      setNotificationCount(
        staffUser
          ? response.downloadRequests.filter(
              (request) => request.status === "pending"
            ).length
          : response.downloadRequests.length
      );
    } else {
      toast.error(response.message);
    }
  };

  const login = async (token) => {
    localStorage.setItem("token", token);
    axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    setUser(true);

    const response = await fetchUserProfile();
    if (response.success) {
      setUserDetails(response.user);
      await getDownloadRequests(response.user);
    } else {
      toast.error(response.message);
    }
  };

  const logout = (navigate) => {
    localStorage.removeItem("token");
    delete axios.defaults.headers.common["Authorization"];
    setUser(null);
    setUserDetails(null);
    setDownloadRequests([]);
    navigate("/login");
  };

  return (
    <AuthContext.Provider
      value={{
        userDetails,
        isStaff,
        downloadRequests,
        notificationCount,
        getDownloadRequests,
        user,
        loading,
        login,
        logout,
      }}
    >
      {!loading && children}
    </AuthContext.Provider>
  );
};
