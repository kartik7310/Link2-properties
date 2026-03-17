"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    Home,
    SquareCheckBig,
    FileText,
    User,
    Video,
    BarChart3,
    Megaphone,
    Settings
} from "lucide-react";

const menu = [
    {
        name: "Dashboard",
        icon: Home,
        path: "/builder-dashboard"
    },
    {
        name: "Add Property",
        icon: SquareCheckBig,
        path: "/builder-dashboard/add-property",
        children: [
            {
                name: "Commercial",
                icon: SquareCheckBig,
                path: "/builder-dashboard/add-property/commercial"
            }
        ]
    },

    {
        name: "My Projects",
        icon: FileText,
        path: "/builder-dashboard/projects"
    },
    {
        name: "Leads",
        icon: User,
        path: "/builder-dashboard/leads"
    },
    {
        name: "Video Meetings",
        icon: Video,
        path: "/builder-dashboard/meetings"
    },

];

export default function BuilderSidebar() {
    const pathname = usePathname();

    return (
        <div className="w-[260px] bg-white border-r p-4">

            <div className="flex flex-col gap-2 mt-4">

                {menu.map((item) => {
                    const Icon = item.icon;
                    const active = pathname === item.path;

                    return (
                        <div key={item.name}>

                            {/* Parent Menu */}
                            <Link
                                href={item.path}
                                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-gray-600 hover:bg-gray-100 transition
        ${active ? "bg-blue-50 text-blue-600 font-medium" : ""}`}
                            >
                                <Icon size={20} />
                                <span>{item.name}</span>
                            </Link>

                            {/* Children Menu */}
                            {item.children && (
                                <div className="ml-8 mt-1 flex flex-col gap-1">
                                    {item.children.map((child) => {
                                        const ChildIcon = child.icon;
                                        const childActive = pathname === child.path;

                                        return (
                                            <Link
                                                key={child.name}
                                                href={child.path}
                                                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-gray-500 hover:bg-gray-100
                ${childActive ? "text-blue-600 font-medium" : ""}`}
                                            >
                                                <ChildIcon size={16} />
                                                {child.name}
                                            </Link>
                                        );
                                    })}
                                </div>
                            )}

                        </div>
                    );
                })}

            </div>

        </div>
    );
}