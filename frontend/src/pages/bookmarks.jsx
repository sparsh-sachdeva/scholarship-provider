
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Nav from "../components/bookmarks/nav.jsx";
import Hero from "../components/bookmarks/hero.jsx";
import { getBookmarks, getProfile, removeBookmark } from "../services/UserApi";
import  Toaster  from "react-hot-toast";

function Bookmarks() {
  const navigate = useNavigate();
  const [bookmarks, setBookmarks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadBookmarks = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await getBookmarks();
      setBookmarks(Array.isArray(data.bookmarks) ? data.bookmarks : []);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load bookmarks");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const verifyAuth = async () => {
      try {
        await getProfile();
        await loadBookmarks();
      } catch {
        navigate("/login");
      }
    };

    verifyAuth();
  }, [navigate]);

  const handleRemoveBookmark = async (scholarshipId) => {
    try {
      await removeBookmark(scholarshipId);
      await loadBookmarks();
      Toaster.success("Bookmark removed successfully");
    } catch (err) {
      Toaster.error(err.response?.data?.message || "Unable to remove bookmark");
    }
  };

  return (
    <>
      <Nav />
      <Hero />

      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
        {loading ? (
          <p className="text-center text-gray-500">Loading bookmarks...</p>
        ) : error ? (
          <p className="text-center text-red-500">{error}</p>
        ) : bookmarks.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-gray-500">
            No bookmarked scholarships yet.
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {bookmarks.map((scholarship) => (
              <div
                key={scholarship._id || scholarship.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-bold text-slate-800">{scholarship.title}</h2>
                    <p className="mt-1 text-sm text-gray-600">{scholarship.provider}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleRemoveBookmark(scholarship._id || scholarship.id)}
                    className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-100"
                  >
                    Remove
                  </button>
                </div>

                <p className="mt-3 line-clamp-3 text-sm text-slate-600">{scholarship.description}</p>

                <div className="mt-4 flex items-center justify-between text-sm">
                  <span className="font-medium text-slate-700">{scholarship.state}</span>
                  <Link
                    to={`/scholarships/${scholarship._id || scholarship.id}`}
                    className="font-semibold text-blue-600 hover:underline"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default Bookmarks;