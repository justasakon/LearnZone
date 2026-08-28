import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { RiImageAddFill, RiDeleteBack2Fill } from "react-icons/ri";
import { FaFilePdf, FaBookOpen, FaChalkboardTeacher } from "react-icons/fa";
import toast from "react-hot-toast";
import { useUserApi } from "../hooks/useUserApi";
import API_URL from "../config";

const BookForm = () => {
  const { fetchBookById, addBook, updateBook, fetchCategories } = useUserApi();
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    category: "",
    type: "lecture",
    description: "",
  });
  const [categories, setCategories] = useState([]);
  const [coverImage, setCoverImage] = useState(null);
  const [coverImageFile, setCoverImageFile] = useState(null);
  const [pdfFile, setPdfFile] = useState(null);
  const [pdfPreview, setPdfPreview] = useState(null);

  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    loadCategories();
    if (id) {
      fetchBookDetails();
    }
  }, [id]);

  const loadCategories = async () => {
    const response = await fetchCategories();
    if (response.success) {
      setCategories(response.categories);
    } else {
      toast.error(response.message);
    }
  };

  const fetchBookDetails = async () => {
    const response = await fetchBookById(id);
    if (response.success) {
      setFormData({
        title: response.book.title,
        author: response.book.author,
        category: response.book.category,
        type: response.book.type || "book",
        description: response.book.description || "",
      });
      if (response.book.coverImage) {
        setCoverImage(`${API_URL}${response.book.coverImage}`);
      }
      if (response.book.pdf) {
        setPdfPreview(`${API_URL}${response.book.pdf}`);
      }
    } else {
      toast.error(response.message);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setCoverImageFile(file);
      setCoverImage(URL.createObjectURL(file));
    }
  };

  const handleRemoveImage = () => {
    setCoverImage(null);
    setCoverImageFile(null);
    document.getElementById("coverImage").value = "";
  };

  const handlePdfChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type === "application/pdf") {
      setPdfFile(file);
      setPdfPreview(URL.createObjectURL(file));
    } else {
      toast.error("Please select a valid PDF file.");
    }
  };

  const handleRemovePdf = () => {
    setPdfFile(null);
    setPdfPreview(null);
    document.getElementById("pdf").value = "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.author || !formData.category) {
      toast.error("All fields are required", { position: "top-right" });
      return;
    }

    const formDataToSend = new FormData();
    formDataToSend.append("title", formData.title);
    formDataToSend.append("author", formData.author);
    formDataToSend.append("category", formData.category);
    formDataToSend.append("type", formData.type);
    formDataToSend.append("description", formData.description);
    if (coverImageFile) formDataToSend.append("coverImage", coverImageFile);
    if (pdfFile) formDataToSend.append("pdf", pdfFile);

    let response;
    if (id) {
      response = await updateBook(id, formDataToSend);
    } else {
      response = await addBook(formDataToSend);
    }

    if (response.success) {
      toast.success(response.message, {
        position: "bottom-right",
      });
      navigate("/manage/books");
    } else {
      toast.error(response.message, {
        position: "top-right",
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Content Type Selector */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Content Type
        </label>
        <div className="flex flex-col sm:flex-row gap-4">
          <button
            type="button"
            onClick={() => setFormData({ ...formData, type: "lecture" })}
            className={`flex items-center space-x-3 px-4 py-3 rounded-lg border-2 text-left ${
              formData.type === "lecture"
                ? "border-blue-600 text-blue-700 bg-blue-50"
                : "border-gray-300 text-gray-600"
            } transition-colors duration-300 ease-linear cursor-pointer`}
          >
            <FaChalkboardTeacher className="text-xl shrink-0" />
            <span>
              <span className="block font-semibold">Lecture</span>
              <span className="text-sm text-gray-500">
                Lesson notes and study material for students
              </span>
            </span>
          </button>
          <button
            type="button"
            onClick={() => setFormData({ ...formData, type: "book" })}
            className={`flex items-center space-x-3 px-4 py-3 rounded-lg border-2 text-left ${
              formData.type === "book"
                ? "border-blue-600 text-blue-700 bg-blue-50"
                : "border-gray-300 text-gray-600"
            } transition-colors duration-300 ease-linear cursor-pointer`}
          >
            <FaBookOpen className="text-xl shrink-0" />
            <span>
              <span className="block font-semibold">Textbook</span>
              <span className="text-sm text-gray-500">
                Reference books and reading materials
              </span>
            </span>
          </button>
        </div>
      </div>

      {/* Text Fields */}
      {["title", "author"].map((field) => (
        <div key={field} className="relative z-0 w-full group">
          <input
            type="text"
            name={field}
            value={formData[field]}
            onChange={handleChange}
            className="block py-2.5 px-0 w-full text-sm text-gray-900 outline-none bg-transparent border-0 border-b-2 border-gray-300 focus:border-blue-600 peer"
            placeholder=" "
          />
          <label className="absolute text-sm text-gray-500 transform -translate-y-6 scale-75 top-3 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:scale-75 peer-focus:-translate-y-6">
            {field === "title"
              ? "Title"
              : formData.type === "lecture"
              ? "Teacher / Facilitator"
              : "Author"}
          </label>
        </div>
      ))}

      {/* Subject / Category Dropdown */}
      <div className="relative z-0 w-full group">
        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
          className="block py-2.5 px-0 w-full text-sm text-gray-900 outline-none bg-transparent border-0 border-b-2 border-gray-300 focus:border-blue-600 cursor-pointer"
        >
          <option value="" disabled>
            Select a subject
          </option>
          {categories.map((category) => (
            <option key={category._id} value={category.name}>
              {category.name}
            </option>
          ))}
        </select>
        <label className="absolute text-sm text-gray-500 transform -translate-y-6 scale-75 top-3">
          Subject / Category
        </label>
      </div>

      {/* Description */}
      <div className="relative z-0 w-full group">
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows="3"
          className="block py-2.5 px-0 w-full text-sm text-gray-900 outline-none bg-transparent border-0 border-b-2 border-gray-300 focus:border-blue-600 peer resize-none"
          placeholder=" "
        />
        <label className="absolute text-sm text-gray-500 transform -translate-y-6 scale-75 top-3 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:scale-75 peer-focus:-translate-y-6">
          Short description (what students will learn)
        </label>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Cover Image Upload */}
        <div className="w-full md:w-64">
          <div className="flex items-center space-x-3">
            <input
              type="file"
              accept="image/*"
              className="hidden"
              id="coverImage"
              onChange={handleImageChange}
            />
            <label
              htmlFor="coverImage"
              className="cursor-pointer flex items-center space-x-2 text-gray-500"
            >
              <RiImageAddFill size={24} />
              <span>Upload cover image</span>
            </label>
          </div>

          {/* Preview Cover Image */}
          {coverImage && (
            <div className="relative mt-4">
              <img
                src={coverImage}
                alt="Cover Preview"
                className="w-48 h-72 object-fill rounded-md shadow-md"
              />
              <button
                onClick={handleRemoveImage}
                type="button"
                className="absolute top-2 left-[150px] text-red-500 p-1 rounded-full cursor-pointer"
              >
                <RiDeleteBack2Fill size={25} />
              </button>
            </div>
          )}
        </div>

        {/* PDF Upload */}
        <div className="w-full md:max-w-md">
          <div className="flex items-center space-x-3">
            <input
              type="file"
              accept="application/pdf"
              className="hidden"
              id="pdf"
              onChange={handlePdfChange}
            />
            <label
              htmlFor="pdf"
              className="cursor-pointer flex items-center space-x-2 text-gray-500"
            >
              <FaFilePdf size={22} />
              <span>Upload PDF file</span>
            </label>
          </div>

          {/* Preview PDF */}
          {pdfPreview && (
            <div className="relative mt-4">
              <iframe
                src={pdfPreview}
                className="w-full h-56 border border-gray-300 shadow-md rounded-md"
                title="PDF Preview"
              />
              <button
                onClick={handleRemovePdf}
                type="button"
                className="absolute top-2 right-2 text-red-500 p-1 rounded-full cursor-pointer bg-white/60"
              >
                <RiDeleteBack2Fill size={25} />
              </button>
            </div>
          )}
        </div>
      </div>

      <button
        type="submit"
        className="w-full sm:w-auto px-6 block ml-auto text-white bg-blue-600 py-2 rounded-lg hover:bg-blue-800 transition-colors duration-300 ease-linear cursor-pointer"
      >
        {id ? "Update Material" : "Upload Material"}
      </button>
    </form>
  );
};

export default BookForm;