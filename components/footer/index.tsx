import imagesLinks from "@/strings/imagesLinks";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaTwitter, FaFacebookF, FaYoutube, FaLinkedinIn } from "react-icons/fa";

export default function Footer() {
    const {classes} = imagesLinks
    return (
        <footer className="bg-gray-900 text-white py-10">
            <div className="container mx-auto px-5 grid grid-cols-1 md:grid-cols-4 gap-8">

                {/* Get In Touch */}
                <div>
                    <h2 className="text-xl font-semibold mb-4">Get In Touch</h2>
                    <p className="flex items-center gap-2">
                        <FaMapMarkerAlt className="text-orange-400" /> 123 Street, Lucknow, India
                    </p>
                    <p className="flex items-center gap-2">
                        <FaPhoneAlt className="text-orange-400" /> +012 345 67890
                    </p>
                    <p className="flex items-center gap-2">
                        <FaEnvelope className="text-orange-400" /> info@example.com
                    </p>
                    <div className="flex gap-3 mt-4">
                        <a href="#" className="bg-gray-700 p-3 rounded-full hover:bg-orange-400"><FaTwitter /></a>
                        <a href="#" className="bg-gray-700 p-3 rounded-full hover:bg-orange-400"><FaFacebookF /></a>
                        <a href="#" className="bg-gray-700 p-3 rounded-full hover:bg-orange-400"><FaYoutube /></a>
                        <a href="#" className="bg-gray-700 p-3 rounded-full hover:bg-orange-400"><FaLinkedinIn /></a>
                    </div>
                </div>

                {/* Quick Links */}
                <div>
                    <h2 className="text-xl font-semibold mb-4">Quick Links</h2>
                    <ul className="space-y-2">
                        <li><a href="#" className="hover:text-orange-400">About Us</a></li>
                        <li><a href="#" className="hover:text-orange-400">Contact Us</a></li>
                        <li><a href="#" className="hover:text-orange-400">Our Services</a></li>
                        <li><a href="#" className="hover:text-orange-400">Privacy Policy</a></li>
                        <li><a href="#" className="hover:text-orange-400">Terms & Condition</a></li>
                    </ul>
                </div>

                {/* Photo Gallery */}
                <div>
                    <h2 className="text-xl font-semibold mb-4">Photo Gallery</h2>
                    <div className="grid grid-cols-3 gap-2">
                        <img src={classes["class1"]} alt="Gallery 1" className="rounded-lg border-4 border-gray-300" />
                        <img src={classes["class2"]} alt="Gallery 1" className="rounded-lg border-4 border-gray-300" />
                        <img src={classes["class3"]} alt="Gallery 1" className="rounded-lg border-4 border-gray-300" />
                        <img src={classes["class4"]} alt="Gallery 1" className="rounded-lg border-4 border-gray-300" />
                        <img src={classes["class5"]} alt="Gallery 1" className="rounded-lg border-4 border-gray-300" />
                        <img src={classes["class6"]} alt="Gallery 1" className="rounded-lg border-4 border-gray-300" />
                    </div>
                </div>

                {/* Newsletter */}
                <div>
                    <h2 className="text-xl font-semibold mb-4">Newsletter</h2>
                    <p className="mb-4 text-gray-400">
                        Stay updated with our latest news and offers.
                    </p>
                    <div className="flex">
                        <input
                            type="email"
                            placeholder="Your email"
                            className="px-4 py-2 rounded-l-lg bg-gray-800 border border-gray-600 focus:outline-none focus:border-orange-400"
                        />
                        <button className="bg-orange-500 px-4 py-2 rounded-r-lg hover:bg-orange-600 text-nowrap">
                            Sign Up
                        </button>
                    </div>
                </div>

            </div>

            {/* Bottom Footer */}
            <div className="border-t border-gray-700 mt-6 pt-6 text-center text-gray-400 text-sm">
                © School Site. All Rights Reserved. Designed by <a href="https://github.com/ruchitaagrahari" className="text-orange-400 hover:underline">Ruchita Agrahari</a>
            </div>
        </footer>
    );
}
