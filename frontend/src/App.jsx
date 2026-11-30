import { Navigate, Route, Routes } from "react-router-dom";
import AppLayout from "./components/AppLayout";
import ProtectedRoute from "./routes/ProtectedRoute";
import { useAuth } from "./context/AuthContext";
import Loading from "./components/Loading";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Jobs from "./pages/candidate/Jobs";
import JobDetails from "./pages/candidate/JobDetails";
import MyApplications from "./pages/candidate/MyApplications";
import Dashboard from "./pages/admin/Dashboard";
import ManageJobs from "./pages/admin/ManageJobs";
import ManageCategories from "./pages/admin/ManageCategories";
import ManageApplications from "./pages/admin/ManageApplications";

function HomeRedirect() {
  const { user, loading } = useAuth();
  if (loading) return <Loading />;
  if (!user) return <Navigate to="/login" replace />;
  return <Navigate to={user.role === "Admin" ? "/admin" : "/jobs"} replace />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomeRedirect />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route element={<ProtectedRoute roles={["Candidate"]} />}>
        <Route element={<AppLayout />}>
          <Route path="/jobs" element={<Jobs />} />
          <Route path="/jobs/:id" element={<JobDetails />} />
          <Route path="/my-applications" element={<MyApplications />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute roles={["Admin"]} />}>
        <Route element={<AppLayout />}>
          <Route path="/admin" element={<Dashboard />} />
          <Route path="/admin/jobs" element={<ManageJobs />} />
          <Route path="/admin/categories" element={<ManageCategories />} />
          <Route path="/admin/applications" element={<ManageApplications />} />
        </Route>
      </Route>

      <Route path="*" element={<HomeRedirect />} />
    </Routes>
  );
}
