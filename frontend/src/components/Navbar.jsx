import { Link, useLocation, useSearchParams } from "react-router-dom";
import { ImLibrary } from "react-icons/im";
import { useState, useEffect, useContext } from "react";
import { FaSearch, FaChalkboardTeacher, FaBars, FaTimes } from "react-icons/fa";
import DownloadRequestNotification from "./DownloadRequestNotification";
import ProfileDropDown from "./ProfileDropDown";
import { AuthContext } from "../context/AuthContext";

const Navbar = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState(searchParams.get("q") || "");
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const { userDetails } = useContext(AuthContext);

  const isStaff =
    userDetails?.role === "teacher" || userDetails?.role === "admin";

  useEffect(() => {
    if (searchTerm.trim()) {
      setSearchParams({ search: searchTerm });
    } else {
      setSearchParams({});
    }
  }, [searchTerm, setSearchParams]);

  const handleScroll = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
    setMenuOpen(false);
  };

  const searchBar = (
    <div className="relative flex items-center w-64 sm:w-72">
      <FaSearch className="absolute left-3 text-gray-400" />
      <input
        type="text"
        className="w-full px-10 py-2 text-white bg-gray-700 rounded-lg focus:outline-none"
        placeholder="Search for learning materials..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
    </div>
  );

  const scrollButtons =
    location.pathname !== "/books" && location.pathname !== "/about" ? (
      <>
        <button
          onClick={() => handleScroll("services-section")}
          className="hover:text-blue-400 transition-colors duration-300 ease-linear cursor-pointer text-left"
        >
          Services
        </button>
        <button
          onClick={() => handleScroll("category-section")}
          className="hover:text-blue-400 transition-colors duration-300 ease-linear cursor-pointer text-left"
        >
          Subjects
        </button>
        <button
          onClick={() => handleScroll("testimonials-section")}
          className="hover:text-blue-400 transition-colors duration-300 ease-linear cursor-pointer text-left"
        >
          Testimonials
        </button>
      </>
    ) : null;

  return (
    <nav className="w-full bg-gray-800 px-4 sm:px-6 py-4 text-white z-50">
      <div className="flex items-center justify-between gap-4">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-3 hover:text-blue-400 shrink-0">
          <ImLibrary className="text-2xl" />
          <span className="text-xl font-extrabold">LearnZone</span>
        </Link>

        {/* Search Bar (desktop) */}
        {location.pathname === "/books" && (
          <div className="hidden md:block">{searchBar}</div>
        )}

        {/* Right Side (desktop) */}
        <div className="hidden md:flex items-center space-x-8">
          {scrollButtons}
          <Link
            to="/books"
            className={`${
              location.pathname === "/books"
                ? "text-blue-400"
                : "hover:text-blue-400 transition-colors duration-300 ease-linear cursor-pointer"
            }`}
          >
            Materials
          </Link>
          <Link
            to="/about"
            className={`${
              location.pathname === "/about"
                ? "text-blue-400"
                : "hover:text-blue-400 transition-colors duration-300 ease-linear cursor-pointer"
            }`}
          >
            About Us
          </Link>

          {/* Staff Console Link */}
          {isStaff && (
            <Link
              to="/manage/books"
              className="flex items-center space-x-2 hover:text-blue-400 transition-colors duration-300 ease-linear"
            >
              <FaChalkboardTeacher className="text-lg" />
              <span>Manage</span>
            </Link>
          )}

          <DownloadRequestNotification />
          <ProfileDropDown />
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-white cursor-pointer"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
        </button>
      </div>

      {/* Mobile search */}
      {location.pathname === "/books" && (
        <div className="mt-3 md:hidden">{searchBar}</div>
      )}

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden mt-4 flex flex-col gap-4 pb-2">
          <div className="flex items-center justify-between">
            <DownloadRequestNotification />
            <ProfileDropDown />
          </div>
          {scrollButtons}
          <Link
            to="/books"
            onClick={() => setMenuOpen(false)}
            className={`${
              location.pathname === "/books"
                ? "text-blue-400"
                : "hover:text-blue-400"
            }`}
          >
            Materials
          </Link>
          <Link
            to="/about"
            onClick={() => setMenuOpen(false)}
            className={`${
              location.pathname === "/about"
                ? "text-blue-400"
                : "hover:text-blue-400"
            }`}
          >
            About Us
          </Link>
          {isStaff && (
            <Link
              to="/manage/books"
              onClick={() => setMenuOpen(false)}
              className="flex items-center space-x-2 hover:text-blue-400"
            >
              <FaChalkboardTeacher className="text-lg" />
              <span>Manage</span>
            </Link>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;