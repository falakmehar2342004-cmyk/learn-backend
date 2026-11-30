const express = require("express");
const router = express.Router();

const { createJob ,getAllJobs, getSingleJob,updateJob, deleteJob,} = require("../controllers/jobController");
const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

router.get("/", getAllJobs);
router.get("/:id", getSingleJob);
router.post("/", protect, authorizeRoles("Admin"), createJob);
router.put("/:id", protect, authorizeRoles("Admin"), updateJob);
router.delete("/:id", protect, authorizeRoles("Admin"), deleteJob);

module.exports = router;