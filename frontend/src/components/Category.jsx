import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useUserApi } from "../hooks/useUserApi";

const cardColors = [
  "bg-blue-600",
  "bg-green-600",
  "bg-purple-600",
  "bg-red-600",
  "bg-yellow-600",
  "bg-indigo-600",
  "bg-pink-600",
  "bg-teal-600",
];

const Category = () => {
  const navigate = useNavigate();
  const { fetchCategories } = useUserApi();
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    const response = await fetchCategories();
    if (response.success) {
      setCategories(response.categories);
    }
  };

  const handleCategoryClick = (category) => {
    navigate(`/books?category=${encodeURIComponent(category.toLowerCase())}`);
  };

  return (
    <div id="category-section" className="text-center">
      <h2 className="text-3xl md:text-4xl font-bold text-center mt-20 mb-2 text-gray-800">
        Browse by Subject
      </h2>
      <p className="text-gray-600 mb-10">
        Explore textbooks and lecture notes for every subject.
      </p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 px-4">
        {categories.map((category, index) => (
          <div key={category._id} className="relative group">
            <button
              onClick={() => handleCategoryClick(category.name)}
              className={`w-full h-36 flex flex-col items-center justify-center rounded-lg shadow text-white ${
                cardColors[index % cardColors.length]
              } group-hover:scale-105 transition-transform duration-300 ease-linear cursor-pointer`}
            >
              <span className="text-5xl font-extrabold mb-2">
                {category.name.charAt(0).toUpperCase()}
              </span>
              <span className="text-lg font-semibold">{category.name}</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Category;