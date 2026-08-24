import bcrypt from "bcryptjs";
import User from "../models/User.js";

// Create the admin account from .env credentials if it doesn't exist
const seedAdmin = async () => {
  const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;

  if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
    console.log("ADMIN_EMAIL/ADMIN_PASSWORD not set in .env, skipping admin seed");
    return;
  }

  const existing = await User.findOne({ email: ADMIN_EMAIL });
  if (existing) return;

  const hashedPassword = await bcrypt.hash(ADMIN_PASSWORD, 10);

  await User.create({
    name: ADMIN_NAME || "Admin",
    email: ADMIN_EMAIL,
    password: hashedPassword,
    role: "admin",
  });

  console.log(`Admin account seeded: ${ADMIN_EMAIL}`);
};

export default seedAdmin;
