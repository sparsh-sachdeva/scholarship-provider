import { Link } from "react-router-dom";

function Nav() {
  return (
    <div className="mx-3 mt-4 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-gray-100 shadow-md sm:mx-4 sm:px-6 sm:text-base md:mx-6 lg:mx-8">
      <Link to="/scholarships" className="inline-flex items-center gap-2 transition hover:opacity-90">
        <span className="text-lg">←</span>
        <span>Back To Scholarships</span>
      </Link>
    </div>
  );
}

export default Nav;
