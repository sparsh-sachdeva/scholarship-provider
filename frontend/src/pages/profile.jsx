import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Hero from "../components/profile/hero.jsx";
import { getProfile, logoutUser } from "../services/UserApi.js";
import Toaster  from "react-hot-toast";

function Profile() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const data = await getProfile();
        setUser(data.User);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load profile");
        navigate("/login");
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, [navigate]);

  const handleLogout = async () => {
    try {
      await logoutUser();
        Toaster.success("Logout successful!");
        navigate("/login");
    } catch (err) {
      Toaster.error(err.response?.data?.message || "Unable to logout");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <Hero
        user={user}
        loading={loading}
        error={error}
        onLogout={handleLogout}
      />
    </div>
  );
}

export default Profile;