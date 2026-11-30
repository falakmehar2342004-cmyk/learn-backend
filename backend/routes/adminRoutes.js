
const express = require("express");
const router = express.Router();

const {
  getDashboardStats,
} = require("../controllers/adminController");

const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

router.get(
  "/dashboard",
  protect,
  authorizeRoles("Admin"),
  getDashboardStats
);
// console.log("Dashboard:", typeof getDashboardStats);
// console.log("Protect:", typeof protect);
// console.log("Authorize:", typeof authorizeRoles);

module.exports = router;
