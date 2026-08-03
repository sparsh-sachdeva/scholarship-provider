import { useEffect, useState } from "react";
import { fetchScholarships } from "../../services/scholarShipsApi";
import { useNavigate } from "react-router-dom";
import { getProfile } from "../../services/UserApi.js";

function FeaturedScholarship() {
  const navigate = useNavigate();
  const [scholarships, setScholarships] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fallbackImages = [
  "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=800&q=80",
];

  useEffect(() => {
  let mounted = true;
  async function load() {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchScholarships({ limit: 3, page: 1 });
      if (!mounted) return;
      setScholarships(Array.isArray(data.items) ? data.items : []);
    } catch (err) {
      if (!mounted) return;
      setError(err.message || "Failed to load featured scholarships");
    } finally {
      if (!mounted) return;
      setLoading(false);
    }
  }
  load();
  return () => { mounted = false; };
}, []);

  const handleOpenScholarship = async (id) => {
    try {
      await getProfile();
      navigate(`/scholarships/${id}`);
    } catch {
      navigate("/login");
    }
  };

  if (loading) return <p className="p-6 text-center text-gray-500">Loading featured scholarships…</p>;
  if (error) return <p className="p-6 text-center text-red-500">Error: {error}</p>;

  return (
    <>
      <div className="text-2xl font-bold m-12 text-center text-blue-500">
        Featured Scholarships
      </div>
      <div className="scholarship-list grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 m-6">
        {scholarships.map((scholarship, index) => {
          const imageSrc =
            scholarship.image ||
            scholarship.imageUrl ||
            fallbackImages[index % fallbackImages.length];

          return (
            <div key={scholarship._id || scholarship.id} className="scholarship-card bg-white rounded shadow-md overflow-hidden">
              <img
                src={imageSrc}
                alt={scholarship.title}
                onError={(e) => {
                  e.currentTarget.src = "/default.jpg";
                }}
                className="w-full h-40 object-cover"
              />
              <div className="p-4">
                <div className=" mb-4">
                <button
                  type="button"
                  onClick={() => handleOpenScholarship(scholarship._id || scholarship.id)}
                  className="text-left text-xl font-bold text-blue-400 hover:underline"
                >
                  {scholarship.title}
                </button>
                </div>
                <p className="text-gray-700 mb-2">{scholarship.provider || scholarship.organization}</p>
                <p className="text-gray-700 mb-2">Deadline: {scholarship.deadline}</p>
                <p className="text-gray-700 mb-2">Amount: {scholarship.amount || scholarship.award}</p>
                <p className="text-gray-700 mb-2">Category: {scholarship.category}</p>
                <p className="text-gray-700">{scholarship.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}

export default FeaturedScholarship;