import { Link, useNavigate } from "react-router-dom";
import { getProfile } from "../../services/UserApi.js";

function Footer() {
    const navigate = useNavigate();

    const handleScholarshipsClick = async () => {
        try {
            await getProfile();
            navigate("/scholarships");
        } catch {
            navigate("/login");
        }
    };

    return(
        <>
            <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 sm:px-6 lg:px-8 lg:flex-row lg:items-center lg:justify-between bg-gradient-to-r from-blue-100 to-blue-300 p-6 rounded-lg shadow-md">
                <div className="space-y-3">
                    <p className="text-lg font-semibold text-slate-900">Scholar Provider</p>
                    <p className="max-w-md text-sm leading-6 text-slate-600">A modern scholarship discovery platform helping students find awards, prepare applications, and pursue education with confidence.</p>
                </div>
                <div className="grid gap-4 sm:grid-cols-3">
                    <button type="button" onClick={handleScholarshipsClick} className="text-left text-sm font-medium text-slate-700 hover:text-blue-600">Scholarships</button>
                    <a className="text-sm font-medium text-slate-700 hover:text-blue-600" href="#about">About us</a>
                    <Link className="text-sm font-medium text-slate-700 hover:text-blue-600" to="/login">Login</Link>
                </div>
            </div>
            <div className="mx-auto mt-10 max-w-7xl border-t border-slate-200 px-4 pt-6 text-center text-sm text-slate-500 sm:px-6 lg:px-8">
                &copy; 2026 Scholarship Provider. All rights reserved.
            </div>
        </>
    );
}

export default Footer;