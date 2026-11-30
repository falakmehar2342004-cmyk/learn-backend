
const express = require("express");
const router = express.Router();

const {
  applyForJob,
  getMyApplications,
  getAllApplications,
  updateApplicationStatus,
} = require("../controllers/applicationController");

const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

// Candidate Routes
router.post(
  "/",
  protect,
  authorizeRoles("Candidate"),
  applyForJob
);

router.get(
  "/my",
  protect,
  authorizeRoles("Candidate"),
  getMyApplications
);

// Admin Routes
router.get(
  "/",
  protect,
  authorizeRoles("Admin"),
  getAllApplications
);

router.patch(
  "/:id/status",
  protect,
  authorizeRoles("Admin"),
  updateApplicationStatus
);

module.exports = router;
