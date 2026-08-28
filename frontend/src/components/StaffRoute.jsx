import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const StaffRoute = ({ children }) => {
  const { user, isStaff } = useContext(AuthContext);

  if (!user) {
    return <Navigate to="/login" />;
  }

  return isStaff ? children : <Navigate to="/" />;
};

export default StaffRoute;