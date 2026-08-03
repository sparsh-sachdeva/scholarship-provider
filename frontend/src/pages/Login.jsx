import {loginUser} from "../services/UserApi.js";
import { useState } from "react";
import { useNavigate,Link } from "react-router-dom";
import  Toaster  from "react-hot-toast";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if(!email || !password) {
                alert("Please fill in all fields");
                Toaster.error("Please fill in all fields");
                return;
            }
            const response = await loginUser({
                email,
                password,
            });
            console.log(response);
            Toaster.success("Login successful!");
            navigate("/");
        } catch (error) {
            Toaster.error(error.response?.data?.message || "Something went wrong");
        }
    };

    return (
        <>
        <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-10">
            <div className="w-full max-w-md bg-white border border-blue-200 rounded-3xl shadow-lg p-6 sm:p-8">
                <div className="text-center mb-10">
                    <h1 className="text-3xl sm:text-4xl font-semibold text-blue-600">Scholarship Provider</h1>
                    <p className="mt-2 text-sm sm:text-base text-gray-500">Welcome back, please login to continue.</p>
                </div>

                <form className="space-y-6" onSubmit={handleSubmit}>
                    <div className="space-y-2">
                        <label className="block text-base font-medium text-gray-700">Email</label>
                        <input
                            className="w-full rounded-xl border border-gray-300 px-4 py-3 text-gray-700 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="block text-base font-medium text-gray-700">Password</label>
                        <input
                            className="w-full rounded-xl border border-gray-300 px-4 py-3 text-gray-700 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
                            type="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>

                    <button type="submit" className="w-full rounded-xl bg-blue-500 py-3 text-base font-semibold text-white transition hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-300">
                        Login
                    </button>
                    <p className="text-center mt-4">
                        Don't have an account? &nbsp; 
                        <span className="text-blue-600">
                             <Link to="/register">Register</Link>
                        </span>
                    </p>
                </form>
            </div>
        </div>
        </>
    )
}

export default Login;