import { useContext, useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import BookCard from "../components/BookCard";
import { FaCheckCircle, FaRegCheckCircle, FaSadTear } from "react-icons/fa";
import { useUserApi } from "../hooks/useUserApi";
import toast from "react-hot-toast";
import LoadingSpinner from "../components/LoadingSpinner";
import { AuthContext } from "../context/AuthContext";

const Books = () => {
  const { userDetails } = useContext(AuthContext);
  const { fetchBooks, fetchCategories } = useUserApi();
  const [books, setBooks] = useState([]);
  const [filteredBooks, setFilteredBooks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams] = useSearchParams();

  // Read search query and category filter from URL
  const searchTerm = searchParams.get("search") || "";
  const initialCategory = searchParams.get("category") || "";
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedType, setSelectedType] = useState("all");

  useEffect(() => {
    fetchAllBooks();
    loadCategories();
  }, []);

  const fetchAllBooks = async () => {
    setLoading(true);
    const response = await fetchBooks();
    if (response.success) {
      setBooks(response.books);
      setFilteredBooks(response.books);
    } else {
      toast.error(response.message);
    }
    setLoading(false);
  };

  const loadCategories = async () => {
    const response = await fetchCategories();
    if (response.success) {
      setCategories(response.categories);
    }
  };

  useEffect(() => {
    let filtered = books;

    if (selectedType !== "all") {
      filtered = filtered.filter(
        (book) => (book.type || "book") === selectedType
      );
    }

    if (selectedCategory) {
      filtered = filtered.filter(
        (book) =>
          book.category.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    if (searchTerm.trim() !== "") {
      filtered = filtered.filter((book) =>
        book.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredBooks(filtered);
  }, [searchTerm, selectedCategory, selectedType, books]);

  const handleCategorySelect = (category) => {
    setSelectedCategory((prevCategory) =>
      prevCategory === category ? null : category
    );
  };

  const handleTypeSelect = (type) => {
    setSelectedType(type);
  };

  return (
    <div className="px-6 py-10 flex flex-col items-center">
      {/* Material Type Tabs */}
      <div className="flex flex-wrap justify-center gap-2 sm:gap-4 mb-6">
        {[
          { key: "all", label: "All" },
          { key: "lecture", label: "Lectures" },
          { key: "book", label: "Textbooks" },
        ].map((type) => (
          <button
            key={type.key}
            onClick={() => handleTypeSelect(type.key)}
            className={`px-4 py-2 text-sm sm:text-base rounded-lg font-semibold transition-colors duration-300 ease-linear cursor-pointer ${
              selectedType === type.key
                ? "bg-blue-600 text-white"
                : "bg-white text-blue-600 border border-blue-600 hover:bg-blue-50"
            }`}
          >
            {type.label}
          </button>
        ))}
      </div>

      {/* Subject Category Filter */}
      <div className="flex flex-wrap justify-center gap-4 mb-6">
        {categories.map((item) => (
          <div
            key={item._id}
            className="flex items-center cursor-pointer"
            onClick={() => handleCategorySelect(item.name)}
          >
            <span className="text-lg capitalize">{item.name}</span>
            <span className="ml-2">
              {selectedCategory.toLowerCase() === item.name.toLowerCase() ? (
                <FaCheckCircle className="text-green-600 text-xl" />
              ) : (
                <FaRegCheckCircle className="text-gray-500 text-xl" />
              )}
            </span>
          </div>
        ))}
      </div>

      {/* Material Display */}
      {loading ? (
        <LoadingSpinner />
      ) : filteredBooks.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-[60vh] text-gray-600">
          <FaSadTear className="text-5xl mb-2" />
          <p className="text-xl">No learning materials found</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
          {filteredBooks.map((book) => (
            <BookCard key={book._id} book={book} user={userDetails} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Books;