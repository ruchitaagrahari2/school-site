import imagesLinks from "@/strings/imagesLinks";
import React from "react";

const TeacherPromo: React.FC = () => {
    const { callToAction } = imagesLinks
    return (
        <div className="container mx-auto py-16">
            <div className=" bg-pink-50 rounded-lg shadow-sm flex flex-col md:flex-row items-center ">
                {/* Image Section */}
                <div className="w-full md:w-1/2">
                    <img
                        src={callToAction}
                        alt="Teacher with students"
                        className="w-full h-auto rounded-lg"
                    />
                </div>

                {/* Content Section */}
                <div className="w-full md:w-1/2 p-6">
                    <h2 className="text-2xl font-bold text-gray-800 mb-4">Become A Teacher</h2>
                    <p className="text-gray-600 mb-4">
                        Tempor erat elitr rebum at clita. Diam dolor diam ipsum sit. Aliqu diam amet
                        diam et eos. Clita erat ipsum et lorem et sit, sed stet lorem sit clita duo justo
                        magna dolore erat amet.
                    </p>
                    <button className="bg-orange-500 text-white py-3 px-6 rounded-lg hover:bg-orange-600 transition flex items-center gap-2">
                        Get Started Now →
                    </button>
                </div>
            </div>
        </div>
    );
};

export default TeacherPromo;
