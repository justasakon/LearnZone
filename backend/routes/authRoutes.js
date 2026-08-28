import express from "express";
import {
  register,
  login,
  getAllUsers,
  getUserProfile,
  addUser,
  deleteUser,
} from "../controllers/authController.js";
import {
  authMiddleware,
  adminMiddleware,
} from "../middleware/authMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";

const router = express.Router();

router.post("/register", upload.single("profilePicture"), register);
router.post("/login", login);
router.get("/users", authMiddleware, adminMiddleware, getAllUsers);
router.get("/profile", authMiddleware, getUserProfile);

// Admin user management
router.post(
  "/admin/add-user",
  authMiddleware,
  adminMiddleware,
  upload.single("profilePicture"),
  addUser
);
router.delete("/users/:id", authMiddleware, adminMiddleware, deleteUser);

export default router;
