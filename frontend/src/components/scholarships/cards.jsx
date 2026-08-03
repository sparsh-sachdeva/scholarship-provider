import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchScholarships } from "../../services/scholarShipsApi";

function Cards({ filters = {} }) {
  const [scholarships, setScholarships] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);

  const SCHOLARSHIPS_PER_PAGE = 12;

  useEffect(() => {
    setCurrentPage(1);
  }, [filters.search, filters.sort, filters.state, filters.status, filters.provider]);

  useEffect(() => {
    let mounted = true;

    async function loadPage() {
      setLoading(true);
      setError(null);

      try {
        const data = await fetchScholarships({
          page: currentPage,
          limit: SCHOLARSHIPS_PER_PAGE,
          search: filters.search,
          sort: filters.sort,
          state: filters.state,
          status: filters.status,
          provider: filters.provider,
        });

        if (!mounted) return;

        setScholarships(Array.isArray(data.items) ? data.items : []);
        setTotalPages(Math.ceil((data.total || 0) / SCHOLARSHIPS_PER_PAGE));
      } catch (err) {
        if (!mounted) return;
        setError(err.message || "Failed to load scholarships");
      } finally {
        if (!mounted) return;
        setLoading(false);
      }
    }

    loadPage();
    return () => {
      mounted = false;
    };
  }, [currentPage, filters]);

  useEffect(() => {
    if (totalPages > 0 && currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [totalPages, currentPage]);

  const goToPage = (page) => setCurrentPage(page);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-2xl font-bold text-gray-800">
          Showing {scholarships.length} Scholarships
        </h2>

        <p className="text-gray-500">
          Page {totalPages === 0 ? 0 : currentPage} of {totalPages}
        </p>
      </div>

      {loading ? (
        <p className="py-10 text-center text-gray-500">Loading scholarships…</p>
      ) : error ? (
        <p className="py-10 text-center text-red-500">Error: {error}</p>
      ) : scholarships.length === 0 ? (
        <p className="py-10 text-center text-gray-500">No scholarships found.</p>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {scholarships.map((scholarship) => (
            <div
              key={scholarship._id || scholarship.id || scholarship.title}
              className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 transition group-hover:text-blue-600">
                      {scholarship.title}
                    </h3>

                    <p className="mt-1 text-gray-500">{scholarship.provider}</p>
                  </div>

                  <button
                    type="button"
                    aria-label={`Bookmark ${scholarship.title}`}
                    className="shrink-0 text-2xl transition hover:scale-110"
                  >
                    ♡
                  </button>
                </div>

                <p className="mt-5 line-clamp-3 text-gray-600">
                  {scholarship.description}
                </p>

                <div className="mt-5">
                  <span className="font-semibold text-gray-800">Eligibility:</span>

                  <p className="line-clamp-2 text-gray-600">
                    {scholarship.eligibility || scholarship.eligibilityCriteria}
                  </p>
                </div>
              </div>

              <div className="border-t border-gray-200" />

              <div className="space-y-3 p-6">
                <div className="flex justify-between">
                  <span className="text-gray-500">Amount</span>
                  <span className="font-semibold">{scholarship.amount}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-500">Deadline</span>
                  <span className="font-semibold">{scholarship.deadline}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-500">State</span>
                  <span className="font-semibold">{scholarship.state}</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-700">
                    {scholarship.status}
                  </span>

                  <Link
                    to={`/scholarships/${scholarship._id || scholarship.id}`}
                    className="font-semibold text-blue-600 transition hover:underline"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div className="mt-14 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            disabled={currentPage === 1}
            onClick={() => goToPage(currentPage - 1)}
            className="rounded-xl border border-gray-300 px-4 py-2 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40 sm:px-5"
          >
            Previous
          </button>

          {Array.from({ length: totalPages }, (_, index) => index + 1).map(
            (page) => (
              <button
                key={page}
                type="button"
                onClick={() => goToPage(page)}
                className={`h-11 w-11 rounded-xl font-semibold ${
                  currentPage === page
                    ? "bg-blue-600 text-white"
                    : "border border-gray-300 hover:bg-gray-100"
                }`}
              >
                {page}
              </button>
            )
          )}

          <button
            type="button"
            disabled={currentPage === totalPages}
            onClick={() => goToPage(currentPage + 1)}
            className="rounded-xl border border-gray-300 px-4 py-2 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40 sm:px-5"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}

export default Cards;