import React from "react";
import { useNavigate } from "react-router-dom";
function SignupScreen() {
  const navigate = useNavigate();
  return (

    <div className="bg-gray-200 min-h-screen flex items-center justify-center px-4">

      {/* Mobile Container */}
      <div className="bg-gray-100 w-full max-w-sm min-h-[640px] border border-gray-300 rounded-lg p-6 flex flex-col justify-between">

        {/* Top Section */}
        <div>

          <h1 className="text-2xl font-bold text-gray-800 mb-6">
            Create your <br /> PopX account
          </h1>

          {/* Full Name */}
          <div className="relative mb-5">
            <label className="absolute -top-2 left-3 bg-gray-100 px-1 text-xs text-purple-600">
              Full Name<span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="Marry Doe"
              className="w-full border border-gray-300 rounded-md px-3 py-2 bg-white focus:outline-none focus:border-purple-500 placeholder:text-gray-900"
            />
          </div>

          {/* Phone Number */}
          <div className="relative mb-5">
            <label className="absolute -top-2 left-3 bg-gray-100 px-1 text-xs text-purple-600">
              Phone number<span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="Marry Doe"
              className="w-full border border-gray-300 rounded-md px-3 py-2 bg-white focus:outline-none focus:border-purple-500 placeholder:text-gray-900"
            />
          </div>

          {/* Email */}
          <div className="relative mb-5">
            <label className="absolute -top-2 left-3 bg-gray-100 px-1 text-xs text-purple-600">
              Email address<span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              placeholder="Marry Doe"
              className="w-full border border-gray-300 rounded-md px-3 py-2 bg-white focus:outline-none focus:border-purple-500 placeholder:text-gray-900"
            />
          </div>

          {/* Password */}
          <div className="relative mb-5">
            <label className="absolute -top-2 left-3 bg-gray-100 px-1 text-xs text-purple-600 ">
              Password<span className="text-red-500">*</span>
            </label>
            <input
              type="password"
              placeholder="Marry Doe"
              className="w-full border border-gray-300 rounded-md px-3 py-2 bg-white focus:outline-none focus:border-purple-500 placeholder:text-gray-900"
            />
          </div>

          {/* Company */}
          <div className="relative mb-6">
            <label className="absolute -top-2 left-3 bg-gray-100 px-1 text-xs text-purple-600">
              Company name
            </label>
            <input
              type="text"
              placeholder="Marry Doe"
              className="w-full border border-gray-300 rounded-md px-3 py-2 bg-white focus:outline-none focus:border-purple-500 placeholder:text-gray-900"
            />
          </div>

          {/* Agency Question */}
          <p className="text-sm text-gray-700 mb-2">
            Are you an Agency?<span className="text-red-500">*</span>
          </p>

          <div className="flex items-center gap-6">
            <label className="flex items-center gap-2 text-sm">
              <input
                type="radio"
                name="agency"
                className="accent-purple-600"
                defaultChecked
              />
              Yes
            </label>

            <label className="flex items-center gap-2 text-sm">
              <input
                type="radio"
                name="agency"
                className="accent-purple-600"
              />
              No
            </label>
          </div>
        </div>

        {/* Bottom Button */}
        <button
          onClick={() => navigate("/dashboard")}
          className="w-full mt-8 bg-gradient-to-r from-purple-600 to-indigo-500 text-white py-3 rounded-md font-semibold hover:opacity-90 transition">
          Create Account
        </button>

      </div>
    </div>
  );
}

export default SignupScreen;