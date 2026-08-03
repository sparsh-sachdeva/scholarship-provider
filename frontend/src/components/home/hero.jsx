import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { getProfile } from "../../services/UserApi.js";

function Hero(){
    const navigate = useNavigate();

    const handleExplore = async () => {
        try {
        await getProfile();
        navigate("/scholarships");
        } catch (error) {
        navigate("/login");
        }
    };
    return(
        <div className="max-w-7xl mx-auto my-10">
            <div className="flex flex-col md:flex-row items-center bg-gradient-to-r from-blue-100 to-blue-200 rounded-3xl shadow-xl overflow-hidden">
                <div className="md:w-1/2 p-10">
                    <span className="inline-block px-4 py-1 mb-4 text-sm font-semibold text-blue-700 bg-white rounded-full shadow">
                        🎓 Scholarship Portal
                    </span>
                    <h1 className="text-5xl font-bold text-gray-800 leading-tight">
                        Find the Perfect <span className="text-blue-600">Scholarship</span>
                    </h1>
                    <p className="mt-6 text-lg text-gray-600">
                        Explore thousands of verified scholarships according to your field of study, academic achievements, and eligibility.
                    </p>
                    <p className="mt-3 text-gray-600">
                        Search, compare, bookmark, and apply for scholarships from universities, organizations, and governments—all in one place.
                    </p>
                    <div className="mt-8 flex gap-4">
                        <button
                        onClick={handleExplore}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold transition"
                        >
                        Explore Scholarships
                        </button>

                        <a
                        href="#about"
                        className="border border-blue-600 text-blue-600 hover:bg-blue-50 px-6 py-3 rounded-xl font-semibold transition"
                        >
                        Learn More
                        </a>
                    </div>
                </div>
                <div className="md:w-1/2">
                    <img
                        src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80"
                        alt="Students studying"
                        className="w-full h-full object-cover md:h-[500px]"
                    />
                </div>
            </div>
        </div>
    );
}

export default Hero;