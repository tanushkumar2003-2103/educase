import React from "react";
import { useNavigate } from "react-router-dom";

function LandingScreen() {

    const navigate = useNavigate();

    return (
        <div className="bg-gray-200 min-h-screen flex items-center justify-center">

            <div className="bg-gray-100 w-[360px] h-[640px] border border-gray-300 flex flex-col justify-end p-6">

                <h1
                    className="text-2xl font-bold text-gray-800 mb-2"
                    style={{ fontFamily: "Arial, Helvetica, sans-serif" }}
                >
                    Welcome to PopX
                </h1>

                <p className="text-gray-500 mb-6">
                    Lorem ipsum dolor sit amet,
                    <br />
                    consectetur adipiscing elit,
                </p>

                <button
                    onClick={() => navigate("/signup")}
                    className="w-full bg-purple-600 text-white py-3 rounded-md font-semibold mb-3 hover:bg-purple-700 transition"
                >
                    Create Account
                </button>

                <button
                    onClick={() => navigate("/login")}
                   className="w-full bg-purple-200 text-gray-800 py-3 rounded-md font-semibold hover:bg-purple-300 transition">
                    Already Registered? Login
                </button>

            </div>
        </div>
    );
}

export default LandingScreen;