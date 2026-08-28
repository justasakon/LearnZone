import express from "express";
import {
  getAllCategories,
  addCategory,
  deleteCategory,
} from "../controllers/categoryController.js";
import {
  authMiddleware,
  teacherOrAdminMiddleware,
} from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/get-all-categories", authMiddleware, getAllCategories);
router.post("/add-category", authMiddleware, teacherOrAdminMiddleware, addCategory);
router.delete(
  "/delete-category/:id",
  authMiddleware,
  teacherOrAdminMiddleware,
  deleteCategory
);

export default router;