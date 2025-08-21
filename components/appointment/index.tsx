import imagesLinks from "@/strings/imagesLinks";

const AppointmentForm = () => {
    const { appointment } = imagesLinks;
    return (
        <div className="container mx-auto flex sm:flex-nowrap flex-wrap bg-red-50 rounded-lg my-12">
            <div className="md:w-1/2 flex flex-col md:ml-auto w-full md:py-8 mt-8 md:mt-0 p-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Make Appointment</h2>
                <form className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <input type="text" placeholder="Guardian Name" className="p-3 border rounded-lg w-full" />
                        <input type="email" placeholder="Guardian Email" className="p-3 border rounded-lg w-full" />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <input type="text" placeholder="Child Name" className="p-3 border rounded-lg w-full" />
                        <input type="number" placeholder="Child Age" className="p-3 border rounded-lg w-full" />
                    </div>
                    <textarea placeholder="Message" className="p-3 border rounded-lg w-full h-24"></textarea>
                    <button type="submit" className="bg-orange-500 text-white w-full p-3 rounded-lg font-semibold">
                        Submit
                    </button>
                </form>
            </div>
            <div className="md:w-1/2 rounded-lg overflow-hidden flex items-end justify-start relative">
                <img
                    src={appointment["appointment"]}
                    alt="Appointment"
                    className="rounded-2xl w-full h-full object-cover absolute"
                />
            </div>
        </div>
    );
};

export default AppointmentForm;
