import imagesLinks from "@/strings/imagesLinks";



const SchoolClasses = () => {
    const {classes} =imagesLinks

    const classesList = [
        {
            title: "Art & Drawing",
            image: classes["class1"], // Replace with actual image URL
            teacher: "Jhon Doe",
            price: "$99",
            age: "3-5 Years",
            time: "9-10 AM",
            capacity: "30 Kids",
        },
        {
            title: "Color Management",
            image: classes["class2"],
            teacher: "Jhon Doe",
            price: "$99",
            age: "3-5 Years",
            time: "9-10 AM",
            capacity: "30 Kids",
        },
        {
            title: "Athletic & Dance",
            image: classes["class3"],
            teacher: "Jhon Doe",
            price: "$99",
            age: "3-5 Years",
            time: "9-10 AM",
            capacity: "30 Kids",
        },
        {
            title: "Language & Speaking",
            image: classes["class4"],
            teacher: "Jhon Doe",
            price: "$99",
            age: "3-5 Years",
            time: "9-10 AM",
            capacity: "30 Kids",
        },
        {
            title: "Religion & History",
            image: classes["class5"],
            teacher: "Jhon Doe",
            price: "$99",
            age: "3-5 Years",
            time: "9-10 AM",
            capacity: "30 Kids",
        },
        {
            title: "General Knowledge",
            image: classes["class6"],
            teacher: "Jhon Doe",
            price: "$99",
            age: "3-5 Years",
            time: "9-10 AM",
            capacity: "30 Kids",
        },
    ];
    return (
        <div className="text-center py-16 container mx-auto">
            <h2 className="text-3xl font-bold text-gray-800">School Classes</h2>
            <p className="text-gray-600 max-w-xl mx-auto mt-2">
                Eirmod sed ipsum dolor sit rebum labore magna erat. Tempor ut dolore lorem kasd vero ipsum sit eirmod sit. Ipsum diam justo sed rebum vero dolor duo.
            </p>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
                {classesList.map((cls, index) => (
                    <div>
                        <div className="flex justify-center">
                            <img src={cls.image} alt={cls.title} className="w-64 h-64 rounded-full border-[15px] border-pink-50" />
                        </div>
                        <div key={index} className="p-6 pt-9 -mt-12 rounded-xl shadow-lg text-center bg-pink-50">

                            <div>

                                <h3 className="text-xl font-semibold mt-4 text-gray-800">{cls.title}</h3>
                                <div className="flex justify-between items-center">

                                    <div className="flex items-center justify-center mt-2 ">
                                        <img
                                            src="https://i.pinimg.com/736x/46/2c/0b/462c0b8f80e6500b824393be09bd9457.jpg"
                                            alt={cls.teacher}
                                            className="w-10 h-10 rounded-full border object-cover"
                                        />
                                        <div className="ml-2 text-left">
                                            <p className="text-red-500 font-semibold">{cls.teacher}</p>
                                            <p className="text-gray-600 text-sm">Teacher</p>
                                        </div>
                                    </div>
                                    <div className="mt-4 bg-orange-500 text-white font-bold py-1 px-4 rounded-lg inline-block">{cls.price}</div>
                                </div>
                                <div className="mt-4 flex text-left text-xs gap-2">
                                    <div className="flex-1 border-t-2 border-red-500">
                                        <p className="text-red-500 font-semibold">Age:</p>
                                        <span className="text-gray-500">{cls.age}</span>
                                    </div>
                                    <div className="flex-1 border-t-2 border-green-500">
                                        <p className="text-green-500 font-semibold">Time:</p>
                                        <span className="text-gray-500">{cls.time}</span>
                                    </div>
                                    <div className="flex-1 border-t-2 border-yellow-500">
                                        <p className="text-yellow-500 font-semibold">Capacity:</p>
                                        <span className="text-gray-500">{cls.capacity}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SchoolClasses;