import React from "react";
import { useNavigate } from "react-router-dom";
function LoginScreen() {
     const navigate = useNavigate();
    return (
        <div className="bg-gray-200 min-h-screen flex items-center justify-center px-4">

            {/* Mobile Container */}
            <div className="bg-gray-100 w-full max-w-sm h-[640px] border border-gray-300 rounded-lg p-6">

                <h1 className="text-[28px] font-bold leading-9 font-bold Rubik text-gray-800 mb-2 ">
                    Sign in to your<span className=" block"> PopX account</span> 
                </h1>

                <p className="text-gray-500 mb-6">
                    Lorem ipsum dolor sit amet,<br />
                    consectetur adipiscing elit,
                </p>

                {/* Email Field */}
                <div className="relative mb-6">
                    <label
                        htmlFor="email"
                        className="absolute -top-2 left-3 bg-gray-100 px-3 text-xs text-purple-600"
                    >
                        Email Address
                    </label>

                    <input
                        type="email"
                        id="email"
                        placeholder="Enter email address"
                        className="w-full border border-gray-300 rounded-md px-3 py-2 bg-white focus:outline-none focus:border-purple-500"
                    />
                </div>

                {/* Password Field */}
                <div className="relative mb-6">
                    <label
                        htmlFor="password"
                        className="absolute -top-2 left-3 bg-gray-100 px-3 text-xs text-purple-600"
                    >
                        Password
                    </label>

                    <input
                        type="password"
                        id="password"
                        placeholder="Enter password"
                        className="w-full border border-gray-300 rounded-md px-3 py-2 bg-white focus:outline-none focus:border-purple-500"
                    />
                </div>

                {/* Login Button */}
                <button
                   onClick={() => navigate("/dashboard")}
                    className="w-full bg-gray-400 text-white py-2 rounded-md font-semibold hover:bg-gray-500 transition">
                    Login
                </button>

            </div>
        </div>
    );
}

export default LoginScreen;