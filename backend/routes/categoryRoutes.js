
const express = require("express");
const router = express.Router();

const {
  createCategory,
  getAllCategories,
  getSingleCategory,
  deleteCategory,
   updateCategory,

} = require("../controllers/categoryController");

const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

// Public Routes
router.get("/", getAllCategories);
router.get("/:id", getSingleCategory);

// Admin Routes
router.post("/", protect, authorizeRoles("Admin"), createCategory);
router.delete("/:id", protect, authorizeRoles("Admin"), deleteCategory);
router.put(
  "/:id",
  protect,
  authorizeRoles("Admin"),
  updateCategory
);

module.exports = router;
