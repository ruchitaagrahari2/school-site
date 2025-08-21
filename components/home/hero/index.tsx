"use client";
import SectionWrapper from "@/components/reuse/SectionWrapper";
import imagesLinks from "@/strings/imagesLinks";
import { useRef } from "react";
import { FaAngleLeft, FaAngleRight } from "react-icons/fa6";
import "swiper/css";
import "swiper/css/navigation";
import { Autoplay, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import HeroOne from "./HeroOne";

const Hero = () => {
    const { hero } = imagesLinks
    const swiperRef = useRef<any>(null);

    return (
        <SectionWrapper>
            <Swiper
                ref={swiperRef}
                modules={[Autoplay, Navigation]}
                spaceBetween={0}
                slidesPerView={1}
                loop={true}
                autoplay={{ delay: 4000, disableOnInteraction: false }}
                className="w-full h-full relative"
            >
                <SwiperSlide>
                    <HeroOne
                        heading="Make A Brighter Future For"
                        heading2="Your Child"
                        description="Vero elitr justo clita lorem. Ipsum dolor at sed stet sit diam no.
                    Kasd rebum ipsum et diam justo clita et kasd rebum sea elitr."
                        image={hero["heroOne"]}
                        extra={<div className="mt-6 flex space-x-4">
                            <a href="#" className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-full font-semibold shadow-lg">
                                Learn More
                            </a>
                            <a href="#" className="bg-black hover:bg-gray-800 text-white px-6 py-3 rounded-full font-semibold shadow-lg">
                                Our Classes
                            </a>
                        </div>}
                    />
                </SwiperSlide>
                <SwiperSlide>
                    <HeroOne
                        heading="The Best Kindergarten School"
                        heading2="For Your Child"
                        description="Vero elitr justo clita lorem. Ipsum dolor at sed stet sit diam no.
                    Kasd rebum ipsum et diam justo clita et kasd rebum sea elitr."
                        image={hero["heroTwo"]}
                        extra={<div className="mt-6 flex space-x-4">
                            <a href="#" className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-full font-semibold shadow-lg">
                                Learn More
                            </a>
                            <a href="#" className="bg-[#053B50] hover:bg-gray-800 text-white px-6 py-3 rounded-full font-semibold shadow-lg">
                                Our Classes
                            </a>
                        </div>}
                    />
                </SwiperSlide>
            </Swiper>

            {/* Navigation Arrows */}
            <div className="absolute inset-y-0 right-6 flex flex-col justify-center items-center space-y-2 z-40">
                <button
                    onClick={() => swiperRef.current?.swiper?.slidePrev()}
                    className="bg-white text-gray-700  p-3 rounded-full shadow-lg hover:bg-orange-500 hover:text-white"
                >
                    <FaAngleLeft />
                </button>
                <button
                    onClick={() => swiperRef.current?.swiper?.slideNext()}
                    className="bg-white text-gray-700  p-3 rounded-full shadow-lg hover:bg-orange-500 hover:text-white"
                >
                    <FaAngleRight />
                </button>
            </div>
        </SectionWrapper>
    );
};

export default Hero;
