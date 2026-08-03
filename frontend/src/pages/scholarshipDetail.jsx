import { useEffect, useState } from "react";
import { useParams,useNavigate } from "react-router-dom";
import Nav from "../components/scholarshipDetails/nav.jsx";
import Hero from "../components/scholarshipDetails/hero.jsx";
import { fetchScholarshipById } from "../services/scholarShipsApi";
import { addBookmark } from "../services/UserApi";
import Toaster  from "react-hot-toast";

function Details() {
  const { id } = useParams();
  const [scholarship, setScholarship] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [bookmarkMessage, setBookmarkMessage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    let mounted = true;

    async function loadScholarship() {
      setLoading(true);
      setError("");

      try {
        const data = await fetchScholarshipById(id);
        if (!mounted) return;
        setScholarship(data);
      } catch (err) {
        if (!mounted) return;
        setError(err.message || "Failed to load scholarship details");
      } finally {
        if (!mounted) return;
        setLoading(false);
      }
    }

    if (id) {
      loadScholarship();
    }

    return () => {
      mounted = false;
    };
  }, [id]);

  if (loading) {
    return (
      <>
        <Nav />
        <div className="mx-auto max-w-5xl px-4 py-10 text-center text-gray-500">
          Loading scholarship details...
        </div>
      </>
    );
  }

  if (error) {
    return (
      <>
        <Nav />
        <div className="mx-auto max-w-5xl px-4 py-10 text-center text-red-500">
          Scholarship Not Found.
        </div>
      </>
    );
  }

  const handleBookmark = async () => {
    try {
    const response = await addBookmark(id);
    setBookmarkMessage(response.message || "Scholarship bookmarked successfully");
    Toaster.success("Scholarship bookmarked successfully");
    navigate("/bookmarks");
  } catch (err) {
    setBookmarkMessage(err.response?.data?.message || "Unable to bookmark this scholarship");
    Toaster.error(err.response?.data?.message || "Unable to bookmark this scholarship");
  }
  };

  return (
    <>
      <Nav />
      <Hero scholarship={scholarship} onBookmark={handleBookmark} bookmarkMessage={bookmarkMessage} />
    </>
  );
}

export default Details;