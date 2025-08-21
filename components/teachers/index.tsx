import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";

const teachers = [
    {
        id: 1,
        name: "Full Name",
        designation: "Designation",
        image: "https://i.pinimg.com/736x/47/30/c5/4730c554e28af25315f91d37ca148982.jpg",
    },
    {
        id: 2,
        name: "Full Name",
        designation: "Designation",
        image: "https://i.pinimg.com/736x/86/bf/9c/86bf9c2a55391154c3ecf0d4ff3b32ca.jpg",
    },
    {
        id: 3,
        name: "Full Name",
        designation: "Designation",
        image: "https://i.pinimg.com/736x/56/dd/3b/56dd3b55e99bc36803930c9f97bc3da3.jpg",
    },
];

const PopularTeachers = () => {
    return (
        <section className="container mx-auto px-4 py-16 mb-16">
            <div className="text-center">
                <h2 className="text-3xl font-bold text-gray-800">Popular Teachers</h2>
                <p className="text-gray-600 mt-2 max-w-2xl mx-auto">
                    Eirmod sed ipsum dolor sit rebum labore magna erat. Tempor ut dolore lorem
                    kasd vero ipsum sit eirmod sit.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mt-10">
                    {teachers.map((teacher) => (
                        <div key={teacher.id} className="relative text-center group mb-16 lg:mb-0">
                            {/* Teacher Image with Oval Background */}
                            <div className="relative w-64 h-80 sm:w-80 sm:h-96 mx-auto bg-gray-200 rounded-full overflow-hidden">
                                <img
                                    src={teacher.image}
                                    alt={teacher.name}
                                    className="w-full h-full object-cover"
                                />
                            </div>

                            {/* Info Overlay */}
                            <div
                                className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 bg-white rounded-full shadow-lg p-5 w-44 sm:w-48 border-8 border-red-100 group-hover:border-orange-500"
                            >
                                <h3 className="text-lg font-semibold text-gray-800">{teacher.name}</h3>
                                <p className="text-sm text-gray-500">{teacher.designation}</p>

                                {/* Social Media Icons */}
                                <div className="flex justify-center mt-2 space-x-3">
                                    <a href="#" className="text-orange-500 text-lg">
                                        <FaFacebookF />
                                    </a>
                                    <a href="#" className="text-orange-500 text-lg">
                                        <FaTwitter />
                                    </a>
                                    <a href="#" className="text-orange-500 text-lg">
                                        <FaInstagram />
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default PopularTeachers;
