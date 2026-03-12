import React from "react";

function AccountSettings() {
    return (
        <div className="bg-white min-h-screen flex items-center justify-center px-4">

           
            <div className="bg-gray-100 w-full max-w-sm min-h-[640px] border border-gray-300">

              
                <div className="px-6 py-4 border-b border-gray-200 bg-white">
                    <h1 className="text-gray-700 font-semibold text-lg">
                        Account Settings
                    </h1>
                </div>

                
                <div className="px-6 py-5 bg-gray-100">

                    <div className="flex items-center gap-4">

                        {/* Profile Image */}
                        <div className="relative">
                            <img
                                src="/images/profile.png"
                                alt="profile"
                                className="w-14 h-14 rounded-full object-cover"
                            />

                            {/* Camera Icon */}
                            <div className="absolute bottom-0 right-0 bg-purple-600 w-5 h-5 rounded-full flex items-center justify-center text-white text-xs">
                                <img src="/images/camera.png" alt="camera" />
                            </div>
                        </div>

                        {/* Name & Email */}
                        <div>
                            <h2 className="text-gray-800 font-semibold text-sm">
                                Marry Doe
                            </h2>
                            <p className="text-gray-600 text-xs">
                                Marry@Gmail.Com
                            </p>
                        </div>

                    </div>

                    {/* Description */}
                    <p className="text-gray-600 text-xs mt-4 leading-relaxed">
                        Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
                        Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam
                        Erat, Sed Diam
                    </p>

                </div>

                {/* Dashed Divider */}
                <div className="border-t border-dashed border-gray-300"></div>

                {/* Empty Space */}
                <div className="flex-1 h-[350px]"></div>

                {/* Bottom Dashed Line */}
                <div className="border-t border-dashed border-gray-300"></div>

            </div>
        </div>
    );
}

export default AccountSettings;