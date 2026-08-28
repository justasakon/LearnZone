import jwt from "jsonwebtoken";

const JWT_SECRET =
  process.env.JWT_SECRET || "learnzone_default_secret_change_in_production";

// Generate JWT Token
const generateToken = (payload) => {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: "1d" });
};

// Verify JWT Token
const verifyToken = (token) => {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (error) {
    return null;
  }
};

export { generateToken, verifyToken };
