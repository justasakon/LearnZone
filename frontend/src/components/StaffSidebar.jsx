import { Link, useLocation, useNavigate } from "react-router-dom";
import { FaFileUpload, FaUsers, FaRegBuilding } from "react-icons/fa";
import { IoNotificationsSharp, IoLogOut } from "react-icons/io5";
import { ImBooks, ImLibrary } from "react-icons/im";
import { FaBookOpen } from "react-icons/fa";
import { FaUserCircle } from "react-icons/fa";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const navLinks = [
  { to: "/manage/books/add", label: "Upload Material", icon: FaFileUpload },
  { to: "/manage/books", label: "All Materials", icon: ImBooks },
  { to: "/manage/categories", label: "Categories", icon: FaBookOpen },
  { to: "/manage/notifications", label: "Notifications", icon: IoNotificationsSharp },
  { to: "/manage/users", label: "All Users", icon: FaUsers, adminOnly: true },
  { to: "/manage/profile", label: "My Profile", icon: FaUserCircle },
];

const StaffSidebar = ({ onClose }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { notificationCount, logout, userDetails } = useContext(AuthContext);
  const isAdmin = userDetails?.role === "admin";

  const handleSelect = () => {
    if (onClose) onClose();
  };

  const handleLogout = () => {
    if (onClose) onClose();
    logout(navigate);
  };

  return (
    <div className="h-full flex flex-col bg-gray-800 w-56 overflow-y-auto">
      <div className="flex flex-col items-center justify-center my-5 px-4">
        <Link
          to="/manage/profile"
          onClick={handleSelect}
          className="flex items-center space-x-3 text-white hover:text-blue-400 transition-colors duration-300 ease-linear"
        >
          <ImLibrary className="text-2xl" />
          <span className="text-2xl font-extrabold">LearnZone</span>
        </Link>
        <hr className="w-full border-[1px] border-white mt-5" />
      </div>

      <div className="flex flex-col gap-5 mt-3 ml-5 pr-3">
        {navLinks
          .filter((link) => !link.adminOnly || isAdmin)
          .map((link) => {
            const active =
              location.pathname === link.to ||
              (link.to === "/manage/books" &&
                location.pathname.startsWith("/manage/edit-book"));
            const Icon = link.icon;
            return (
              <Link
                key={link.to}
                to={link.to}
                onClick={handleSelect}
                className={`relative flex items-center space-x-3 ${
                  active ? "text-blue-400" : "text-white"
                } hover:text-blue-400 transition-colors duration-300 ease-linear`}
              >
                <Icon className="text-lg" />
                <span className="text-lg font-semibold">{link.label}</span>
                {link.label === "Notifications" && notificationCount > 0 && (
                  <span className="absolute top-0 left-2 bg-red-500 text-white text-xs rounded-full px-1.5">
                    {notificationCount}
                  </span>
                )}
              </Link>
            );
          })}

        <div
          className="flex items-center space-x-3 cursor-pointer text-white hover:text-red-500 transition-colors duration-300 ease-linear"
          onClick={handleLogout}
        >
          <IoLogOut className="text-lg" />
          <span className="text-lg font-semibold">Logout</span>
        </div>
      </div>

      <Link
        to="/"
        onClick={handleSelect}
        className="mt-auto mb-5 ml-5 flex items-center space-x-3 text-gray-300 hover:text-blue-400 transition-colors duration-300 ease-linear"
      >
        <FaRegBuilding className="text-lg" />
        <span className="text-lg font-semibold">Student Area</span>
      </Link>
    </div>
  );
};

export default StaffSidebar;