import { useEffect, useState } from "react";
import { FaEdit, FaPlus, FaSadTear } from "react-icons/fa";
import { RiDeleteBin5Fill } from "react-icons/ri";
import { Link } from "react-router-dom";
import { useUserApi } from "../hooks/useUserApi";
import LoadingSpinner from "../components/LoadingSpinner";
import toast from "react-hot-toast";
import API_URL from "../config";

const ManageBooks = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const { fetchBooks, deleteBook } = useUserApi();

  useEffect(() => {
    fetchAllBooks();
  }, []);

  const fetchAllBooks = async () => {
    setLoading(true);
    const response = await fetchBooks();
    if (response.success) {
      setBooks(response.books);
    } else {
      toast.error(response.message, {
        position: "bottom-right",
      });
    }
    setLoading(false);
  };

  const handleDelete = async (id) => {
    const response = await deleteBook(id);
    if (response.success) {
      toast.success(response.message, {
        position: "bottom-right",
      });
      fetchAllBooks();
    } else {
      toast.error(response.message, {
        position: "bottom-right",
      });
    }
  };

  return (
    <div className="p-2 sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <h2 className="text-2xl font-bold text-gray-800">All Materials</h2>
        <Link
          to="/manage/books/add"
          className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-800 transition-colors duration-300 ease-linear"
        >
          <FaPlus />
          <span>Upload Material</span>
        </Link>
      </div>
      {loading ? (
        <div className="flex justify-center items-center h-[60vh]">
          <LoadingSpinner />
        </div>
      ) : books.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-[60vh] text-gray-600">
          <FaSadTear className="text-5xl mb-2" />
          <p className="text-xl">No materials uploaded yet</p>
        </div>
      ) : (
        <div className="relative overflow-x-auto">
          <table className="w-full text-sm text-left border border-gray-200 text-gray-500">
            <thead className="text-xs text-gray-700 uppercase border-b border-gray-200 bg-gray-100">
              <tr>
                <th scope="col" className="px-6 py-3">
                  Title
                </th>
                <th scope="col" className="px-6 py-3">
                  Type
                </th>
                <th scope="col" className="px-6 py-3">
                  Author
                </th>
                <th scope="col" className="px-6 py-3">
                  Category
                </th>
                <th scope="col" className="px-6 py-3">
                  Likes
                </th>
                <th scope="col" className="px-6 py-3">
                  Upload Date
                </th>
                <th scope="col" className="px-6 py-3 text-center">
                  Cover Image
                </th>
                <th scope="col" className="px-6 py-3 text-center">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {books.map((book) => (
                <tr key={book._id} className="bg-white border-b border-gray-200">
                  <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
                    {book.title}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-2 py-1 rounded-md text-xs font-semibold ${
                        book.type === "lecture"
                          ? "bg-purple-100 text-purple-700"
                          : "bg-green-100 text-green-700"
                      }`}
                    >
                      {book.type === "lecture" ? "Lecture" : "Textbook"}
                    </span>
                  </td>
                  <td className="px-6 py-4">{book.author}</td>
                  <td className="px-6 py-4">{book.category}</td>
                  <td className="px-6 py-4">{book.likes}</td>
                  <td className="px-6 py-4">
                    {new Date(book.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex justify-center">
                      <img
                        src={`${API_URL}${book.coverImage}`}
                        alt={book.title}
                        className="w-16 h-24 object-fill"
                      />
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex justify-center gap-2">
                      <Link
                        to={`/manage/edit-book/${book._id}`}
                        className="text-2xl p-1 text-blue-500 hover:bg-blue-700 hover:text-white transition-colors duration-300 ease-linear"
                      >
                        <FaEdit />
                      </Link>
                      <button
                        onClick={() => handleDelete(book._id)}
                        className="text-2xl p-1 text-red-500 hover:bg-red-700 hover:text-white transition-colors duration-300 ease-linear cursor-pointer"
                      >
                        <RiDeleteBin5Fill />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ManageBooks;