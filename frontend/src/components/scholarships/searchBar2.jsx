import { useEffect, useState } from "react";

function SearchBar({ filters, onFiltersChange }) {
  const [localFilters, setLocalFilters] = useState(filters);

  useEffect(() => {
    setLocalFilters(filters);
  }, [filters]);

  const handleChange = (key, value) => {
    const nextFilters = { ...localFilters, [key]: value };
    setLocalFilters(nextFilters);
    if (key !== "search") {
      onFiltersChange(nextFilters);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onFiltersChange(localFilters);
  };

  return (
    <>
      <div className="max-w-7xl mx-auto my-12 bg-white rounded-2xl shadow-lg p-6">
        <form onSubmit={handleSubmit} className="flex flex-col md:flex-row items-center gap-4">
          <div className="relative flex-1 w-full">
            <input
              name="search"
              value={localFilters.search}
              onChange={(e) => handleChange("search", e.target.value)}
              type="text"
              placeholder="🔍 Search scholarships, providers..."
              className="w-full rounded-xl border border-gray-300 px-5 py-3 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
            />
          </div>

          <button
            type="submit"
            className="w-full md:w-auto rounded-xl bg-blue-600 px-8 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            Search
          </button>
        </form>
      </div>

      <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row sm:flex-wrap gap-4 justify-center lg:justify-between">
        <div className="w-full sm:w-[48%] lg:w-auto">
          <select
            name="sort"
            value={localFilters.sort}
            onChange={(e) => handleChange("sort", e.target.value)}
            className="w-full md:w-64 rounded-xl border border-gray-300 px-4 py-3 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
          >
            <option value="">Sort</option>
            <option value="Newest">Newest</option>
            <option value="Oldest">Oldest</option>
            <option value="Nearest Deadline">Nearest Deadline</option>
            <option value="Farthest Deadline">Farthest Deadline</option>
          </select>
        </div>

        <div className="w-full sm:w-[48%] lg:w-auto">
          <select
            name="state"
            value={localFilters.state}
            onChange={(e) => handleChange("state", e.target.value)}
            className="w-full md:w-64 rounded-xl border border-gray-300 px-4 py-3 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
          >
            <option value="">State</option>
            <option value="Maharashtra">Maharashtra</option>
            <option value="Gujrat">Gujrat</option>
            <option value="Tamil Nadu">Tamil Nadu</option>
            <option value="West Bengal">West Bengal</option>
            <option value="Karnataka">Karnataka</option>
            <option value="Uttar Pradesh">Uttar Pradesh</option>
          </select>
        </div>

        <div className="w-full sm:w-[48%] lg:w-auto">
          <select
            name="status"
            value={localFilters.status}
            onChange={(e) => handleChange("status", e.target.value)}
            className="w-full md:w-64 rounded-xl border border-gray-300 px-4 py-3 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
          >
            <option value="">Status</option>
            <option value="Open">Open</option>
            <option value="Close">Close</option>
          </select>
        </div>

        <div className="w-full sm:w-[48%] lg:w-auto">
          <select
            name="provider"
            value={localFilters.provider}
            onChange={(e) => handleChange("provider", e.target.value)}
            className="w-full md:w-64 rounded-xl border border-gray-300 px-4 py-3 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
          >
            <option value="">Provider</option>
            <option value="AICTE">AICTE</option>
            <option value="UGC">UGC</option>
            <option value="Department Of Science & Technology">Department Of Science & Technology</option>
          </select>
        </div>
      </div>
    </>
  );
}

export default SearchBar;