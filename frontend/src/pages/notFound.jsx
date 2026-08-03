import { Link } from "react-router-dom";

function NotFound() {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-gray-100">

            <h1 className="text-7xl font-bold text-blue-600">
                404
            </h1>

            <h2 className="mt-4 text-3xl font-semibold">
                Page Not Found
            </h2>

            <p className="mt-3 text-gray-500">
                The page you are looking for doesn't exist.
            </p>

            <Link
                to="/"
                className="mt-8 rounded-xl bg-blue-600 px-6 py-3 text-white hover:bg-blue-700"
            >
                Go Home
            </Link>

        </div>
    );
}

export default NotFound;