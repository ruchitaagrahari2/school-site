"use client"
import { motion } from "framer-motion";
import { FaBookReader } from "react-icons/fa";
import { FaBus, FaHouseChimneyMedical } from "react-icons/fa6";
import { IoFootballSharp } from "react-icons/io5";

const facilities = [
    {
        title: "School Bus",
        description: "Eirmod sed ipsum dolor sit rebum magna erat lorem kasd vero ipsum sit",
        icon: <FaBus className="text-red-500" />,
        bgColor: "bg-red-500",
        textColor: "text-red-500",
    },
    {
        title: "Playground",
        description: "Eirmod sed ipsum dolor sit rebum magna erat lorem kasd vero ipsum sit",
        icon: <IoFootballSharp className="text-green-500" />,
        bgColor: "bg-green-500",
        textColor: "text-green-500",
    },
    {
        title: "Healthy Canteen",
        description: "Eirmod sed ipsum dolor sit rebum magna erat lorem kasd vero ipsum sit",
        icon: <FaHouseChimneyMedical className="text-yellow-500" />,
        bgColor: "bg-yellow-500",
        textColor: "text-yellow-500",
    },
    {
        title: "Positive Learning",
        description: "Eirmod sed ipsum dolor sit rebum magna erat lorem kasd vero ipsum sit",
        icon: <FaBookReader className="text-blue-500" />,
        bgColor: "bg-blue-500",
        textColor: "text-blue-500",
    },
];

const SchoolFacilities = () => {
    return (
        <div className="text-center py-12 container mx-auto px-2">
            <h2 className="text-3xl font-bold text-gray-800">School Facilities</h2>
            <p className="text-gray-500 max-w-2xl mx-auto mt-2">
                Eirmod sed ipsum dolor sit rebum labore magna erat. Tempor ut dolore lorem kasd vero ipsum sit.
            </p>
            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {facilities.map((facility, index) => (
                    <motion.div
                        key={index}
                        className={`facility-item group`}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: index * 0.2 }}
                        viewport={{ once: true }}
                    >
                        <motion.div
                            className={`${facility.bgColor} facility-icon  group-hover:`}
                            initial={{ scale: 0 }}
                            animate={{ scale: 1.1 }}
                            transition={{ duration: 0.5, ease: "easeOut" }}
                        >
                            <span className={`${facility.bgColor}`}></span>
                            <p className="text-5xl">{facility.icon}</p>
                            <span className={`${facility.bgColor}`}></span>
                        </motion.div>
                        <div className={`facility-text ${facility.bgColor}`}>
                            <h3 className={`mt-12 text-xl font-semibold ${facility.textColor}`}>
                                {facility.title}
                            </h3>
                            <p className="text-gray-600 text-center my-4">{facility.description}</p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default SchoolFacilities;
