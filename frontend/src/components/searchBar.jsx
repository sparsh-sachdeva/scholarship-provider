import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getProfile } from "../services/UserApi.js";

function SearchBar() {
    const navigate = useNavigate();
    const [search, setSearch] = useState("");

    const handleSubmit = async (event) => {
        event.preventDefault();

        try {
            await getProfile();
            const query = search.trim();
            navigate(query ? `/scholarships?search=${encodeURIComponent(query)}` : "/scholarships");
        } catch {
            navigate("/login");
        }
    };

    return (
        <div className="max-w-7xl mx-auto my-12 bg-white rounded-2xl shadow-lg p-6">
            <form onSubmit={handleSubmit} className="flex flex-col md:flex-row items-center gap-4">
                <div className="relative flex-1 w-full">
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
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
    );
}

export default SearchBar;