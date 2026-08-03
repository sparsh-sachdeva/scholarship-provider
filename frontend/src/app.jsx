import { useEffect, useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Profile from "./pages/profile.jsx";
import Home from "./pages/Home2.jsx";
import AllScholarships from "./pages/allScholarships.jsx";
import ScholarshipDetails from "./pages/scholarshipDetail.jsx";
import Bookmarks from "./pages/bookmarks.jsx";
import Admin from "./pages/admin.jsx";
import { getProfile } from "./services/UserApi.js";
import NotFound from "./pages/NotFound.jsx";

function AdminRoute() {
  const [authorized, setAuthorized] = useState(null);

  useEffect(() => {
    const checkAdminAccess = async () => {
      try {
        const data = await getProfile();
        const role = data?.User?.role || data?.user?.role || data?.role;
        setAuthorized(role === "admin");
      } catch {
        setAuthorized(false);
      }
    };

    checkAdminAccess();
  }, []);

  if (authorized === null) {
    return <div className="p-6 text-center text-slate-600">Checking admin access...</div>;
  }

  return authorized ? <Admin /> : <Navigate to="/login" replace />;
}

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/" element={<Home />} />
      <Route path="/scholarships" element={<AllScholarships />} />
      <Route path="/scholarships/:id" element={<ScholarshipDetails />} />
      <Route path="/bookmarks" element={<Bookmarks />} />
      <Route path="/admin" element={<AdminRoute />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

export default App;
