import { useState } from "react";
import { Outlet, Link } from "react-router-dom";
import { ImLibrary } from "react-icons/im";
import { FaBars, FaTimes } from "react-icons/fa";
import StaffSidebar from "../components/StaffSidebar";

const StaffLayout = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Desktop sidebar */}
      <div className="hidden lg:block h-full">
        <StaffSidebar />
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={closeMenu}
          />
          <div className="absolute inset-y-0 left-0 shadow-lg">
            <button
              onClick={closeMenu}
              className="absolute top-4 -right-10 text-white p-2 cursor-pointer"
              aria-label="Close menu"
            >
              <FaTimes size={22} />
            </button>
            <StaffSidebar onClose={closeMenu} />
          </div>
        </div>
      )}

      {/* Mobile top bar */}
      <div className="fixed top-0 inset-x-0 z-30 flex items-center justify-between bg-gray-800 px-4 py-3 text-white lg:hidden">
        <button
          onClick={() => setMenuOpen(true)}
          className="cursor-pointer"
          aria-label="Open menu"
        >
          <FaBars size={22} />
        </button>
        <Link to="/manage/books" className="flex items-center space-x-2">
          <ImLibrary className="text-xl" />
          <span className="text-lg font-extrabold">LearnZone Staff</span>
        </Link>
        <span className="w-6" />
      </div>

      {/* Content */}
      <div className="flex-grow overflow-auto pt-14 lg:pt-0">
        <div className="p-4 lg:p-8">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default StaffLayout;