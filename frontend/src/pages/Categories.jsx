import { useEffect, useState } from "react";
import { FaBookOpen, FaPlus } from "react-icons/fa";
import { RiDeleteBin5Fill } from "react-icons/ri";
import { useUserApi } from "../hooks/useUserApi";
import LoadingSpinner from "../components/LoadingSpinner";
import toast from "react-hot-toast";

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [categoryName, setCategoryName] = useState("");
  const [loading, setLoading] = useState(true);
  const { fetchCategories, addCategory, deleteCategory } = useUserApi();

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    setLoading(true);
    const response = await fetchCategories();
    if (response.success) {
      setCategories(response.categories);
    } else {
      toast.error(response.message, {
        position: "bottom-right",
      });
    }
    setLoading(false);
  };

  const handleAddCategory = async (e) => {
    e.preventDefault();
    if (!categoryName.trim()) {
      toast.error("Please enter a category name", {
        position: "bottom-right",
      });
      return;
    }
    const response = await addCategory(categoryName.trim());
    if (response.success) {
      toast.success(response.message, {
        position: "bottom-right",
      });
      setCategoryName("");
      loadCategories();
    } else {
      toast.error(response.message, {
        position: "bottom-right",
      });
    }
  };

  const handleDelete = async (id) => {
    const response = await deleteCategory(id);
    if (response.success) {
      toast.success(response.message, {
        position: "bottom-right",
      });
      loadCategories();
    } else {
      toast.error(response.message, {
        position: "bottom-right",
      });
    }
  };

  return (
    <div className="p-2 sm:p-4">
      <h2 className="text-2xl font-bold mb-4">Subject Categories</h2>
      <p className="text-gray-600 mb-6">
        These are the school subjects used to organise textbooks and lectures.
        Teachers and admins can add or remove categories.
      </p>

      {/* Add Category Form */}
      <form
        onSubmit={handleAddCategory}
        className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-8"
      >
        <input
          type="text"
          value={categoryName}
          onChange={(e) => setCategoryName(e.target.value)}
          placeholder="Enter a new subject / category, e.g. Economics"
          className="w-full sm:w-72 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600"
        />
        <button
          type="submit"
          className="flex items-center justify-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-800 transition-colors duration-300 ease-linear cursor-pointer"
        >
          <FaPlus />
          <span>Add Category</span>
        </button>
      </form>

      {/* Category List */}
      {loading ? (
        <div className="flex justify-center items-center h-[50vh]">
          <LoadingSpinner />
        </div>
      ) : categories.length === 0 ? (
        <p className="text-gray-600">No categories yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {categories.map((category) => (
            <div
              key={category._id}
              className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-lg shadow"
            >
              <div className="flex items-center space-x-3">
                <FaBookOpen className="text-xl text-blue-600 shrink-0" />
                <span className="text-lg font-medium break-words">
                  {category.name}
                </span>
              </div>
              <button
                onClick={() => handleDelete(category._id)}
                className="text-2xl p-1 text-red-500 hover:bg-red-700 hover:text-white transition-colors duration-300 ease-linear cursor-pointer shrink-0"
              >
                <RiDeleteBin5Fill />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Categories;