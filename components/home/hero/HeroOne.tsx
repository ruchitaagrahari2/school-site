import React from "react";

interface HeroOneProps {
    heading: string;
    heading2: string
    description: string;
    image: string;
    extra: React.ReactNode;
}

export default function HeroOne({ heading, heading2, description, image, extra }: HeroOneProps) {
    return (
        <section className="relative w-full h-screen bg-cover bg-center" style={{ backgroundImage: `url('${image}')` }}>
            {/* Overlay */}
            <div className="absolute inset-0 bg-black bg-opacity-40"></div>

            {/* Content */}
            <div className="relative z-10 flex flex-col items-start justify-center h-full text-white px-6 md:px-16 max-w-3xl">
                <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                    {heading} <br /> {heading2}
                </h1>
                <p className="mt-4 text-lg md:text-xl">
                    {description}
                </p>
                {extra}
            </div>
        </section>
    );
}
