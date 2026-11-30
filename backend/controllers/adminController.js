
const Job = require("../models/Job");
const Application = require("../models/Application");
const User = require("../models/User");

// Admin Dashboard
const getDashboardStats = async (req, res) => {
  try {
    const totalJobs = await Job.countDocuments();

    const totalApplications =
      await Application.countDocuments();

    const totalCandidates = await User.countDocuments({
      role: "Candidate",
    });

    const totalOpenJobs = await Job.countDocuments({
      status: "Open",
    });

    res.status(200).json({
      message: "Dashboard data fetched successfully",
      dashboard: {
        totalJobs,
        totalApplications,
        totalCandidates,
        totalOpenJobs,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
   getDashboardStats: getDashboardStats,
};
