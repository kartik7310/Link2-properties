import Image from "next/image";
import { Pencil } from "lucide-react";
import { Project, BadgeType } from "@/app/mock-data/projectMockData";
import { ProjectBadge } from "./Projectbadge";

interface ProjectCardProps {
    project: Project;
    onView?: (id: string) => void;
    onEdit?: (id: string) => void;
}

export default function ProjectCard({ project, onView, onEdit }: ProjectCardProps) {
    const { _id, media, title, location, pricing, leadsCount, status } = project;

    const image = media?.photos?.[0] || "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400&q=80";
    const city = location?.city || "N/A";
    const priceText = pricing?.startingPrice
        ? `₹ ${pricing.startingPrice.toLocaleString()}`
        : pricing?.expectedPrice
            ? `₹ ${pricing.expectedPrice.toLocaleString()}`
            : "Price on Request";

    // Standardize badge types
    const badgeType: BadgeType = status === "LIVE" || status === "PUBLISHED" ? "live" : status === "DRAFT" ? "draft" : "list";

    return (
        <div className="flex bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-200 min-h-[135px]">

            {/* ── Left: Property Image ── */}
            <div className="relative w-[140px] flex-shrink-0">
                <Image
                    src={image}
                    alt={title}
                    fill
                    className="object-cover"
                    sizes="140px"
                />
            </div>

            {/* ── Right: Card Body ── */}
            <div className="flex flex-col flex-1 px-4 py-3.5 relative min-w-0">

                {/* Badge — absolute top-right */}
                <ProjectBadge label={status} type={badgeType} />

                {/* Title */}
                <h3 className="text-[14.5px] font-bold text-gray-900 leading-tight pr-14">
                    {title}
                </h3>

                {/* Location */}
                <p className="text-[11.5px] text-gray-400 mt-1 leading-tight">
                    {city}
                </p>

                {/* Price */}
                <p className="text-[13.5px] font-bold text-gray-900 mt-2">
                    {priceText}
                </p>

                {/* Leads */}
                {leadsCount !== undefined && (
                    <div className="flex items-center gap-2 mt-2">
                        {/* Circular icon matching screenshot */}
                        <span className="w-4 h-4 rounded-full border-[1.5px] border-blue-500 bg-white flex items-center justify-center">
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                        </span>
                        <span className="text-[11.5px] text-gray-500">
                            <span className="font-semibold text-gray-700">{leadsCount}</span> Leads
                        </span>
                    </div>
                )}

                {/* ── Actions: pinned to bottom-right ── */}
                <div className="flex gap-2 mt-auto pt-2 justify-end">
                    <button
                        onClick={() => onView?.(_id)}
                        className="h-[30px] px-3.5 text-[12px] font-medium text-gray-600 bg-white border border-gray-200 rounded-md hover:border-gray-300 hover:bg-gray-50 transition-all"
                    >
                        View
                    </button>
                    <button
                        onClick={() => onEdit?.(_id)}
                        className="h-[30px] px-3.5 text-[12px] font-medium text-gray-600 bg-white border border-gray-200 rounded-md hover:border-gray-300 hover:bg-gray-50 transition-all flex items-center gap-1.5"
                    >
                        <Pencil className="w-3 h-3" />
                        Edit
                    </button>
                </div>

            </div>
        </div>
    );
}