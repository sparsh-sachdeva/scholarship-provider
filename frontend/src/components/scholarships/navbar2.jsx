import {Link} from "react-router-dom";

function navbar2(){
    return (
         <header className="sticky top-0 z-50 bg-blue-600 text-white shadow-md">
            <div className=" max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <h1 className="text-2xl font-bold">Scholarship Provider</h1>
                <nav>
                    <ul className="flex space-x-4">
                        <li>
                            <Link to="/bookmarks" className="hover:text-gray-400 border border-white px-4 py-2 rounded">Bookmarks</Link>
                        </li>
                        <li>
                            <Link to="/profile" className="hover:text-gray-400 border border-white px-4 py-2 rounded">Your Profile</Link>
                        </li>
                    </ul>
                </nav>
            </div>
        </header>
    );
}

export default navbar2;