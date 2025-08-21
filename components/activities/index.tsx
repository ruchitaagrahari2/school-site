import React from "react";

const CulturalActivities = () => {
    return (
        <section className="py-16 constainer mx-auto p-2">
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">
                {/* Text Section */}
                <div className="md:w-1/2">
                    <h2 className="text-4xl font-bold text-gray-800 leading-snug">
                        Learn More About Our Work And Our <br /> Cultural Activities
                    </h2>
                    <p className="text-gray-600 mt-4">
                        Tempor erat elitr rebum at clita. Diam dolor diam ipsum sit. Aliqu
                        diam amet diam et eos. Clita erat ipsum et lorem et sit, sed stet
                        lorem sit clita duo justo magna dolore erat amet.
                    </p>
                    <p className="text-gray-600 mt-4">
                        Stet no et lorem dolor et diam, amet duo ut dolore vero eos. No stet
                        est diam rebum amet diam ipsum.
                    </p>

                    {/* Button + Profile */}
                    <div className="mt-6 flex items-center gap-6 justify-between">
                        <button className="bg-orange-500 text-white px-6 py-3 rounded-full font-semibold hover:bg-orange-600 transition">
                            Read More
                        </button>

                        {/* Profile Section */}
                        <div className="flex items-center">
                            <img
                                src="https://avatars.githubusercontent.com/u/93257774?v=4"
                                alt="Jhon Doe"
                                className="w-10 h-10 rounded-full border-2 border-white shadow-md"
                            />
                            <div className="ml-3">
                                <h4 className="text-orange-500 font-semibold">Prashant Srivastav</h4>
                                <p className="text-gray-500 text-sm">CEO & Founder</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Images Section */}
                <div className="md:w-1/2 flex flex-wrap justify-center relative">
                    {/* Large Image */}
                    <div className="w-52 h-52 md:w-72 md:h-72 rounded-full border-[10px] border-[#FFE8E5] overflow-hidden">
                        <img
                            src="https://i.pinimg.com/736x/d5/fd/a1/d5fda12bf40d76815ec5e7c73d37f7d6.jpg"
                            alt="Kids Reading"
                            className="w-full h-full object-cover"
                        />
                    </div>

                    {/* Smaller Images */}
                    <div className="absolute -bottom-10 left-10 w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-[#FFE8E5] overflow-hidden">
                        <img
                            src="https://i.pinimg.com/236x/3f/16/0d/3f160d3769fa93ab619b4102d944cf4a.jpg"
                            alt="Kids Playing"
                            className="w-full h-full object-cover"
                        />
                    </div>

                    <div className="absolute -bottom-10 right-10 w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-[#FFE8E5] overflow-hidden">
                        <img
                            src="https://i.pinimg.com/736x/b1/61/a1/b161a19083ed184ff76b6a2b2065fc12.jpg"
                            alt="Kids with Camera"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CulturalActivities;
