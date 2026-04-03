"use client";

import Image from "next/image";
import { Bell, Clock, Menu } from "lucide-react";
import Link from "next/link";

export default function Navbar({ onMenuClick }: { onMenuClick?: () => void }) {
    return (
        <nav className="w-full h-16 bg-white border-b flex items-center justify-between px-4 md:px-6">

            {/* LEFT SECTION */}
            <div className="flex items-center gap-2 md:gap-3">
                <button
                    onClick={onMenuClick}
                    className="p-2 hover:bg-gray-100 rounded-lg lg:hidden"
                >
                    <Menu size={20} className="text-gray-600" />
                </button>

                <div className="w-8 h-8 md:w-9 md:h-9 bg-cyan-400 rounded-lg flex items-center justify-center shrink-0">
                    <div className="w-2.5 h-2.5 md:w-3 md:h-3 bg-white rounded-full"></div>
                </div>

                <Link href="/home">
                    <span className="text-lg md:text-xl font-semibold text-gray-800 whitespace-nowrap">
                        Link<span className="text-blue-500">2</span>Builder
                    </span>
                </Link>
            </div>


            {/* SEARCH BAR */}
            <div className="hidden md:flex flex-1 max-w-2xl mx-4 lg:mx-8">
                <input
                    type="text"
                    placeholder="Search projects..."
                    className="w-full bg-gray-100 rounded-full px-6 py-2 outline-none text-gray-600 placeholder-gray-400"
                />
            </div>


            {/* RIGHT SECTION */}
            <div className="flex items-center gap-6">

                {/* Notification */}
                <div className="relative cursor-pointer">
                    <Bell size={20} className="text-gray-600" />
                </div>

                {/* Activity */}
                <div className="relative cursor-pointer">
                    <Clock size={20} className="text-gray-600" />

                    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-1.5 rounded-full">
                        6
                    </span>
                </div>


                {/* USER PROFILE */}
                <div className="flex items-center gap-2 cursor-pointer">

                    <Image
                        src="https://randomuser.me/api/portraits/men/32.jpg"
                        alt="user"
                        width={34}
                        height={34}
                        className="rounded-full"
                    />

                    <span className="text-gray-700 font-medium">
                        Rajiv Broker
                    </span>

                    <svg
                        className="w-4 h-4 text-gray-600"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                    >
                        <path d="M6 9l6 6 6-6" />
                    </svg>
                </div>

            </div>
        </nav>
    );
}