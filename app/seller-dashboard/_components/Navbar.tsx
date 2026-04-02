"use client";

import { Bell, Menu, Search, User, LogOut } from "lucide-react";
import Link from "next/link";
import { 
    DropdownMenu, 
    DropdownMenuContent, 
    DropdownMenuItem, 
    DropdownMenuLabel, 
    DropdownMenuSeparator, 
    DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";

export default function SellerNavbar({ onMenuClick }: { onMenuClick?: () => void }) {
    return (
        <nav className="w-full h-16 bg-white border-b border-gray-100 flex items-center justify-between px-4 md:px-8 sticky top-0 z-30">
            {/* Left Section */}
            <div className="flex items-center gap-4">
                <button 
                    onClick={onMenuClick}
                    className="p-2 hover:bg-gray-50 rounded-xl lg:hidden transition-colors"
                >
                    <Menu size={20} className="text-gray-600" />
                </button>
                
                <div className="hidden md:flex items-center bg-gray-50 px-4 py-2 rounded-2xl w-72 border border-transparent focus-within:border-blue-100 focus-within:bg-white transition-all">
                    <Search size={18} className="text-gray-400" />
                    <input 
                        type="text" 
                        placeholder="Search listings..." 
                        className="bg-transparent border-none outline-none ml-2 text-sm w-full placeholder:text-gray-400"
                    />
                </div>
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-3">
                {/* Notifications */}
                <button className="p-2.5 hover:bg-gray-50 rounded-xl relative transition-colors group">
                    <Bell size={20} className="text-gray-500 group-hover:text-blue-600" />
                    <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                </button>

                <div className="h-8 w-[1px] bg-gray-100 mx-2 hidden sm:block"></div>

                {/* Profile Dropdown */}
                <DropdownMenu>
                    <DropdownMenuTrigger className="flex items-center gap-3 p-1.5 hover:bg-gray-50 rounded-2xl transition-colors outline-none cursor-pointer">
                        <div className="w-9 h-9 bg-gradient-to-tr from-blue-600 to-blue-400 rounded-xl flex items-center justify-center shadow-md shadow-blue-100">
                            <User size={20} className="text-white" />
                        </div>
                        <div className="hidden sm:block text-left">
                            <p className="text-sm font-semibold text-gray-900 leading-none">Seller Account</p>
                            <p className="text-[11px] text-gray-500 mt-1 uppercase tracking-wider font-medium">Premium</p>
                        </div>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-56 p-2 rounded-2xl">
                        <DropdownMenuLabel>My Account</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="rounded-xl cursor-pointer">
                            Profile
                        </DropdownMenuItem>
                        <DropdownMenuItem className="rounded-xl cursor-pointer">
                            Billing
                        </DropdownMenuItem>
                        <DropdownMenuItem className="rounded-xl cursor-pointer">
                            Help Center
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="rounded-xl cursor-pointer text-red-600 focus:text-red-700 focus:bg-red-50">
                            <LogOut size={16} className="mr-2" />
                            Logout
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </nav>
    );
}
