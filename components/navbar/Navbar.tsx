"use client";
import Link from "next/link";
import NextTopLoader from "nextjs-toploader";
import { useState } from "react";
import { FaBookOpen, FaChevronDown } from "react-icons/fa";
import { FiMenu, FiX } from "react-icons/fi";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [dropdownOpen, setDropdownOpen] = useState(false);

    const menuItems = [
        { name: "Home", href: "/", className: "text-orange-500 font-semibold" },
        { name: "About Us", href: "/about-us", className: "text-gray-700 hover:text-orange-500" },
        { name: "Classes", href: "/classes", className: "text-gray-700 hover:text-orange-500" },
    ];

    const dropdownItems = [
        { name: "School Facilities", href: "/facilities" },
        { name: "Become a Teacher", href: "/join" },
        { name: "Popular Teachers", href: "/teachers" },
        { name: "Make Appointment", href: "/appointment" },
    ];

    return (
        <header className="sticky top-0 w-full z-50 bg-white">
            <NextTopLoader showSpinner={false} color="#2299DD" />
            <nav className="container mx-auto flex justify-between items-center p-4">
                {/* Logo */}
                <div className="flex items-center space-x-2">
                    <FaBookOpen className="text-orange-500 text-2xl" />
                    <h1 className="text-xl font-bold text-orange-500">SchoolName</h1>
                </div>

                {/* Desktop Menu */}
                <ul className="hidden md:flex space-x-6 items-center">
                    {menuItems.map((item, index) => (
                        <li key={index}>
                            <Link href={item.href} className={item.className}>{item.name}</Link>
                        </li>
                    ))}

                    {/* Dropdown */}
                    <li className="relative">
                        <button
                            className="text-gray-700 hover:text-orange-500 flex items-center space-x-2"
                            onClick={() => setDropdownOpen(!dropdownOpen)}
                        >
                            <span>More</span> <FaChevronDown fontSize="small" />
                        </button>
                        {dropdownOpen && (
                            <ul className="absolute left-0 mt-2 w-max bg-white border border-gray-200 rounded-lg shadow-lg">
                                {dropdownItems.map((item, index) => (
                                    <li key={index}>
                                        <Link href={item.href} className="block px-4 py-2 hover:bg-orange-100">{item.name}</Link>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </li>
                    <li><Link href="/contact" className="text-gray-700 hover:text-orange-500">Contact Us</Link></li>
                </ul>

                {/* Join Us Button */}
                <a href="#" className="hidden md:block bg-orange-500 text-white px-4 py-2 rounded-full hover:bg-orange-600">
                    Join Us →
                </a>

                {/* Mobile Menu Button */}
                <button className="md:hidden text-2xl text-gray-700" onClick={() => setIsOpen(true)}>
                    <FiMenu />
                </button>
            </nav>

            {/* Mobile Menu */}
            <div className={`fixed top-0 right-0 h-full bg-white shadow-lg w-2/3 transform ${isOpen ? "translate-x-0" : "translate-x-full"} transition-transform duration-300`}>
                <div className="p-4 flex justify-end">
                    <button className="text-2xl text-gray-700" onClick={() => setIsOpen(false)}>
                        <FiX />
                    </button>
                </div>
                <ul className="flex flex-col space-y-4 p-6">
                    {menuItems.map((item, index) => (
                        <li key={index}>
                            <Link href={item.href} className={item.className}>{item.name}</Link>
                        </li>
                    ))}
                    <li className="relative">
                        <button className="text-gray-700 hover:text-orange-500 flex items-center w-full justify-between" onClick={() => setDropdownOpen(!dropdownOpen)}>
                            <span>More</span> <FaChevronDown />
                        </button>
                        {dropdownOpen && (
                            <ul className="mt-2 bg-gray-100 rounded-lg">
                                {dropdownItems.map((item, index) => (
                                    <li key={index}>
                                        <Link href={item.href} className="block px-4 py-2 hover:bg-orange-200">{item.name}</Link>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </li>
                    <li><Link href="/contact" className="text-gray-700 hover:text-orange-500">Contact Us</Link></li>
                </ul>
                <div className="p-6">
                    <a href="#" className="block bg-orange-500 text-white px-4 py-2 rounded-full text-center hover:bg-orange-600">
                        Join Us →
                    </a>
                </div>
            </div>
        </header>
    );
}
