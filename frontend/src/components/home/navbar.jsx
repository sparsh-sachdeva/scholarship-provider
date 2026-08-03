import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getProfile } from "../../services/UserApi.js";

function Navbar() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [userRole, setUserRole] = useState("");

    useEffect(() => {
        const checkAuth = async () => {
            try {
                const data = await getProfile();
                setIsLoggedIn(true);
                setUserRole(data?.User?.role || data?.user?.role || data?.role || "");
            } catch {
                setIsLoggedIn(false);
                setUserRole("");
            }
        };

        checkAuth();
    }, []);

    return(
        <header className="sticky top-0 z-50 bg-blue-600 text-white shadow-md">
            <div className=" max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <h1 className="text-2xl font-bold">Scholarship Provider</h1>
                <nav>
                    <ul className="flex flex-wrap gap-3">
                        {isLoggedIn ? (
                            <>
                                <li>
                                    <Link to="/bookmarks" className="hover:text-gray-400 border border-white px-4 py-2 rounded">Bookmarks</Link>
                                </li>
                                <li>
                                    <Link to="/profile" className="hover:text-gray-400 border border-white px-4 py-2 rounded">Profile</Link>
                                </li>
                                {userRole === "admin" && (
                                    <li>
                                        <Link to="/admin" className="hover:text-gray-400 border border-white px-4 py-2 rounded">Admin</Link>
                                    </li>
                                )}
                            </>
                        ) : (
                            <>
                                <li>
                                    <Link to="/login" className="hover:text-gray-400 border border-white px-4 py-2 rounded">Login</Link>
                                </li>
                                <li>
                                    <Link to="/register" className="hover:text-gray-400 border border-white px-4 py-2 rounded">Register</Link>
                                </li>
                            </>
                        )}
                    </ul>
                </nav>
            </div>
        </header>
    );
}

export default Navbar;