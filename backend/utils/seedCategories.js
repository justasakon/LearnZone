import Category from "../models/Category.js";

// Default school subject categories created on first startup
const DEFAULT_CATEGORIES = [
  "Mathematics",
  "English",
  "Science",
  "Physics",
  "Chemistry",
  "Biology",
  "History",
  "Geography",
  "Information Technology",
  "Literature",
  "Business Studies",
  "Commerce",
  "Agriculture",
  "Health Science",
  "Civic Education",
];

// Create the default categories if none exist
const seedCategories = async () => {
  const count = await Category.countDocuments();
  if (count > 0) return;

  await Category.insertMany(
    DEFAULT_CATEGORIES.map((name) => ({ name }))
  );
  console.log(`Seeded ${DEFAULT_CATEGORIES.length} default subject categories`);
};

export default seedCategories;