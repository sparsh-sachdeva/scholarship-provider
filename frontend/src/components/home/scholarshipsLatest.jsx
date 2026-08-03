import { useEffect, useState } from "react";
import { fetchScholarships } from "../../services/scholarShipsApi";
import { Link, useNavigate } from "react-router-dom";
import { getProfile } from "../../services/UserApi.js";

function LatestScholarship() {
  const navigate = useNavigate();
  const [scholarships, setScholarships] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fallbackImages = [
  "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=800&q=80",
];

  useEffect(() => {
  let mounted = true;
  async function load() {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchScholarships({ offset: 3, limit: 6 });
      if (!mounted) return;
      setScholarships(Array.isArray(data.items) ? data.items : []);
    } catch (err) {
      if (!mounted) return;
      setError(err.message || "Failed to load latest scholarships");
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

  if (loading) return <p className="p-6 text-center text-gray-500">Loading latest scholarships…</p>;
  if (error) return <p className="p-6 text-center text-red-500">Error: {error}</p>;

  return (
    <>
      <div className="text-3xl font-bold mt-12 mb-4 ml-10 text-blue-500">
        Latest Scholarships
      </div>
      <div className="ml-10 mr-10">
        <p className="text-xl text-gray-700">
          Explore the most recent scholarship opportunities available to students across various fields and disciplines.
        </p>
      </div>
      <div className="mt-8 mb-8">
      <button
        type="button"
        onClick={async () => {
          try {
            await getProfile();
            navigate("/scholarships");
          } catch {
            navigate("/login");
          }
        }}
        className="ml-10 mb-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold transition">
        View All Scholarships
      </button>
      </div>
      <div className="flex overflow-x-auto gap-4 snap-x snap-mandatory pb-4 scrollbar-hide card-list m-6">
        {scholarships.map((scholarship, index) => {
          const imageSrc =
            scholarship.image ||
            scholarship.imageUrl ||
            fallbackImages[index % fallbackImages.length];

          return (
            <div
              key={scholarship._id || scholarship.id}
              className="snap-start shrink-0 w-80 bg-white rounded-lg shadow-md overflow-hidden"
            >
              <img
                src={imageSrc}
                alt={scholarship.title}
                onError={(e) => {
                  e.currentTarget.src = "/default.jpg";
                }}
                className="w-full h-40 object-cover"
              />
              <div className="p-4">
                <div className="mb-2">
                <button
                  type="button"
                  onClick={() => handleOpenScholarship(scholarship._id || scholarship.id)}
                  className="text-left text-xl font-bold text-blue-500 hover:underline"
                >
                  {scholarship.title}
                </button>
                </div>
                <p className="text-gray-700 mb-2">
                  {scholarship.provider || scholarship.organization}
                </p>
                <p className="text-gray-700 mb-2">
                  Deadline: {scholarship.deadline}
                </p>
                <p className="text-gray-700 mb-2">
                  Amount: {scholarship.amount || scholarship.award}
                </p>
                <p className="text-gray-700 mb-2">
                  Category: {scholarship.category}
                </p>
                <p className="text-gray-700">
                  {scholarship.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}

export default LatestScholarship;