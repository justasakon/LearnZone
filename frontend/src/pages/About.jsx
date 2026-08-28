import aboutImg from "../assets/about_img.jpg";

const About = () => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between px-6">
      {/* Left Section - Image */}
      <div className="md:w-1/2">
        <img src={aboutImg} alt="About Us" className="w-full h-auto" />
      </div>

      {/* Right Section - Content & Contact Button */}
      <div className="md:w-1/2 md:pl-10 mt-8 md:mt-0 space-y-8">
        <h1 className="text-4xl font-bold text-gray-800">About Us</h1>
        <p className="text-lg text-gray-600">
          LearnZone is built for schools to help every student understand their
          lessons. Teachers and admins upload lectures, notes, and textbooks
          organised by subject, so learners always have helpful material at
          their fingertips.
        </p>
        <p className="text-lg text-gray-600">
          Students can browse materials by subject, read them online, react to
          them, and request downloads for offline study. Teachers can focus on
          teaching while LearnZone handles organising and sharing the resources.
        </p>
        <p className="text-lg text-gray-600">
          Teachers and admins approve download requests, ensuring students get
          the content they need quickly and safely. This system creates a
          seamless learning experience for both teachers and learners.
        </p>

        <button className="inline-block px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-800 transition-colors duration-300 ease-linear cursor-pointer">
          Contact Us
        </button>
      </div>
    </div>
  );
};

export default About;
