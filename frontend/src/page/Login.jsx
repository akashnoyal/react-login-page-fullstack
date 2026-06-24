import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");

        // Frontend Validation
        if (!email || !password) {
            setError("Please fill in all fields");
            return;
        }

        try {
            const response = await axios.post(
                "http://localhost:3000/login",
                {
                    email,
                    password,
                }
            );

            if (response.data.success) {
                navigate("/dashboard");
            }
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Something went wrong"
            );
        }
    };

    return (
        <div
            className="min-h-screen bg-cover bg-center relative"
            style={{
                backgroundImage:
                    "url('https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=1920&auto=format&fit=crop')",
            }}
        >
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/75"></div>

            {/* Logo */}
            <div className="relative z-10 px-8 py-6">
                <h1 className="text-red-600 text-4xl md:text-5xl font-bold">
                    NETFLIX
                </h1>
            </div>

            {/* Login Form */}
            <div className="relative z-10 flex justify-center items-center min-h-[85vh] px-4">
                <div className="bg-black/75 p-8 md:p-12 rounded-md w-full max-w-md">
                    <h2 className="text-white text-3xl font-bold mb-8">
                        Sign In
                    </h2>

                    {error && (
                        <div className="bg-red-600 text-white p-3 rounded mb-4">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <input
                            type="email"
                            placeholder="Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-gray-700 text-white px-4 py-4 rounded outline-none focus:ring-2 focus:ring-red-600"
                        />

                        <input
                            type="password"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full bg-gray-700 text-white px-4 py-4 rounded outline-none focus:ring-2 focus:ring-red-600"
                        />

                        <button
                            type="submit"
                            className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded font-semibold transition"
                        >
                            Sign In
                        </button>
                    </form>

                    <div className="flex justify-between text-sm text-gray-400 mt-4">
                        <label className="flex items-center gap-2">
                            <input type="checkbox" />
                            Remember me
                        </label>

                        <button
                            type="button"
                            className="hover:underline"
                        >
                            Need help?
                        </button>
                    </div>

                    <div className="mt-10">
                        <p className="text-gray-400">
                            New to Netflix?{" "}
                            <span className="text-white cursor-pointer hover:underline">
                                Sign up now.
                            </span>
                        </p>

                        <p className="text-xs text-gray-500 mt-4">
                            This page is protected by Google reCAPTCHA to ensure
                            you're not a bot.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Login;