"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    Home,
    PlusCircle,
    LayoutList,
    Briefcase,
    Users,
    Settings,
    X,
    Store
} from "lucide-react";

const menu = [
    {
        name: "Dashboard",
        icon: Home,
        path: "/seller-dashboard"
    },
    {
        name: "Add Property",
        icon: PlusCircle,
        path: "/seller-dashboard/add-property"
    },
    {
        name: "My Listings",
        icon: LayoutList,
        path: "/seller-dashboard/listings"
    },
    {
        name: "My Projects",
        icon: Briefcase,
        path: "/seller-dashboard/projects"
    },
    {
        name: "Leads",
        icon: Users,
        path: "/seller-dashboard/leads"
    },
    {
        name: "Settings",
        icon: Settings,
        path: "/seller-dashboard/settings"
    },
];

export default function SellerSidebar({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
    const pathname = usePathname();

    return (
        <>
            {/* Mobile Overlay */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/40 z-40 lg:hidden backdrop-blur-sm transition-opacity duration-300"
                    onClick={onClose}
                />
            )}

            {/* Sidebar Content */}
            <div className={`
                fixed lg:relative inset-y-0 left-0 z-50
                w-[260px] bg-white border-r border-gray-100 flex flex-col
                transform transition-all duration-300 ease-in-out shadow-xl lg:shadow-none
                ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
            `}>
                {/* Header / Logo */}
                <div className="p-6 border-b border-gray-50 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-200">
                            <Store className="text-white" size={24} />
                        </div>
                        <span className="font-bold text-gray-900 text-xl tracking-tight">Seller HUB</span>
                    </div>
                    <button onClick={onClose} className="lg:hidden p-2 hover:bg-gray-100 rounded-full transition-colors">
                        <X size={20} className="text-gray-500" />
                    </button>
                </div>

                {/* Navigation Menu */}
                <nav className="flex-1 overflow-y-auto px-4 py-6 space-y-1CustomScrollbar">
                    {menu.map((item) => {
                        const Icon = item.icon;
                        const active = pathname === item.path;

                        return (
                            <Link
                                key={item.name}
                                href={item.path}
                                onClick={() => {
                                    if (window.innerWidth < 1024) onClose();
                                }}
                                className={`
                                    flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all duration-200 group
                                    ${active 
                                        ? "bg-blue-600 text-white shadow-md shadow-blue-100 font-medium translate-x-1" 
                                        : "text-gray-500 hover:bg-gray-50 hover:text-blue-600"}
                                `}
                            >
                                <Icon 
                                    size={20} 
                                    className={`transition-colors ${active ? "text-white" : "group-hover:text-blue-600"}`} 
                                />
                                <span className="text-[15px]">{item.name}</span>
                            </Link>
                        );
                    })}
                </nav>
            </div>
        </>
    );
}
