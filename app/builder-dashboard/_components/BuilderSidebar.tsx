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
        path: "/builder-dashboard/add-property"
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
                        <Link
                            key={item.name}
                            href={item.path}
                            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-gray-600 hover:bg-gray-100 transition
                ${active ? "bg-blue-50 text-blue-600 font-medium" : ""}
              `}
                        >
                            <Icon size={20} />
                            <span>{item.name}</span>
                        </Link>
                    );
                })}

            </div>

        </div>
    );
}