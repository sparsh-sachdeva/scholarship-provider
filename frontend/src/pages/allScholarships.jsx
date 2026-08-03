import { useEffect,useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import Navbar2 from "../components/scholarships/navbar2.jsx";
import SearchBar from "../components/scholarships/searchBar2.jsx";
import Hero from "../components/scholarships/hero.jsx";
import Cards from "../components/scholarships/cards.jsx";
import { getProfile } from "../services/UserApi.js";

function AllScholarships(){
    const navigate = useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();

  const getFiltersFromParams = () => ({
    search: searchParams.get("search") ?? "",
    sort: searchParams.get("sort") ?? "",
    state: searchParams.get("state") ?? "",
    status: searchParams.get("status") ?? "",
    provider: searchParams.get("provider") ?? "",
  });
    const [filters, setFilters] = useState(getFiltersFromParams);

  useEffect(() => {
    const verifyAuth = async () => {
      try {
        await getProfile();
      } catch {
        navigate("/login");
      }
    };

    verifyAuth();
    setFilters(getFiltersFromParams());
  }, [navigate, searchParams]);

  const updateSearchParams = (nextFilters) => {
    const params = new URLSearchParams();
    Object.entries(nextFilters).forEach(([key, value]) => {
      if (value?.toString().trim() !== "") {
        params.set(key, value);
      }
    });
    setSearchParams(params, { replace: true });
  };

  const handleFiltersChange = (changes) => {
    const nextFilters = { ...filters, ...changes };
    setFilters(nextFilters);
    updateSearchParams(nextFilters);
  };
    return(
        <>
            <Navbar2 />
            <Hero />
            <SearchBar filters={filters} onFiltersChange={handleFiltersChange} />
            <Cards filters={filters} />
            <div className="mx-auto mt-10 max-w-7xl border-t border-slate-200 px-4 pt-6 text-center text-sm text-slate-500 sm:px-6 lg:px-8">
                &copy; 2026 Scholarship Provider. All rights reserved.
            </div>
        </>
    );
}
export default AllScholarships;