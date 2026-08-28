import addBook from "../assets/add_book.png";
import editBook from "../assets/edit_book.png";
import deleteBook from "../assets/delete_book.png";
import likeBook from "../assets/add_like_book.png";
import downloadBook from "../assets/download_book.png";
import readBook from "../assets/read_book.png";
import loginUser from "../assets/login_user.png";
import registerUser from "../assets/register_user.png";

const services = [
  {
    name: "Upload Material",
    image: addBook,
    description:
      "Teachers and admins can upload lectures, notes, and textbooks easily.",
  },
  {
    name: "Edit Material",
    image: editBook,
    description:
      "Update titles, subjects, cover images, and PDF files whenever needed.",
  },
  {
    name: "Delete Material",
    image: deleteBook,
    description: "Remove outdated or unnecessary materials when required.",
  },
  {
    name: "React",
    image: likeBook,
    description: "Students can react to lectures and materials they find helpful.",
  },
  {
    name: "Download Material",
    image: downloadBook,
    description: "Approved students can download materials for offline study.",
  },
  {
    name: "Read Online",
    image: readBook,
    description: "Read lectures and textbooks online directly through the platform.",
  },
  {
    name: "Student Login",
    image: loginUser,
    description: "Students can log in to access their personalized learning space.",
  },
  {
    name: "Create Account",
    image: registerUser,
    description: "New students and teachers can create an account to join LearnZone.",
  },
];

const Services = () => {
  return (
    <div id="services-section">
      <h2 className="text-3xl md:text-4xl font-bold text-center mt-5 mb-10 text-gray-800">
        Our Services
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {services.map((service, index) => (
          <div
            key={index}
            className="p-4 rounded-lg border-2 shadow border-gray-200 flex flex-col items-center space-y-4 transition-transform duration-300 ease-linear hover:scale-105"
          >
            <img src={service.image} alt={service.name} className="w-16 h-16" />
            <h3 className="text-xl font-semibold">{service.name}</h3>
            <p className="text-gray-600 text-center">{service.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
