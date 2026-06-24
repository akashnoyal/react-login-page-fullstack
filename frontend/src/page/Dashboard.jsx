import { useNavigate } from "react-router-dom";

function Dashboard() {
    const navigate = useNavigate();

    const handleLogout = () => {
        navigate("/");
    };

    return (
        <div
            className="min-h-screen bg-cover bg-center relative text-white"
            style={{
                backgroundImage:
                    "url('https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=1920&auto=format&fit=crop')",
            }}
        >
            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black/70"></div>

            {/* Content Wrapper */}
            <div className="relative z-10">
                {/* Navbar */}
                <nav className="flex justify-between items-center px-8 py-5">
                    <h1 className="text-red-600 text-4xl font-bold">
                        NETFLIX
                    </h1>

                    <button
                        onClick={handleLogout}
                        className="bg-red-600 px-5 py-2 rounded hover:bg-red-700 transition"
                    >
                        Logout
                    </button>
                </nav>

                {/* Content */}
                <div className="flex flex-col items-center justify-center h-[80vh] text-center px-4">
                    <h2 className="text-5xl font-bold mb-4">
                        Welcome to Dashboard 🎉
                    </h2>

                    <p className="text-gray-300 text-lg mb-8">
                        Login Successful
                    </p>

                    <div className="bg-black/60 backdrop-blur-sm p-8 rounded-lg max-w-md w-full border border-gray-700">
                        <h3 className="text-2xl font-semibold mb-4">
                            User Information
                        </h3>

                        <p className="text-gray-300">
                            You have successfully logged in.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Dashboard;