import { Link } from "react-router-dom";

function Nav() {
  return (
    <Link 
    to="/scholarships"
    className="mx-auto max-w-9xl px-3 sm:px-4 lg:px-6">
    <div className="mx-3 mt-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-gray-100 shadow-md sm:mx-4 sm:px-6 sm:text-base md:mx-6 lg:mx-8">
      <div
        className="inline-flex items-center gap-2 transition hover:opacity-90"
      >
        <span className="text-lg">←</span>
        <div>Back To Scholarships</div>
      </div>
    </div>
    </Link>
  );
}

export default Nav;