import heroImg from "../assets/hero_img.jpg";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between">
      {/* Left Section */}
      <div className="md:w-1/2 space-y-8">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
          LearnZone Management System
        </h1>
        <p className="text-lg text-gray-600">
          LearnZone is your school's digital learning hub. Teachers and admins
          upload helpful lectures, notes, and textbooks for every subject so
          students can understand lessons faster and better. Explore, read
          online, and download materials anytime, anywhere.
        </p>
        <Link
          to="/about"
          className="inline-block px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-800 transition-colors duration-300 ease-linear"
        >
          About Us
        </Link>
      </div>

      {/* Right Section */}
      <div className="md:w-1/2 mt-8 md:mt-0">
        <img
          src={heroImg}
          alt="LearnZone Management System"
          className="w-full h-auto object-cover"
        />
      </div>
    </div>
  );
};

export default Hero;
