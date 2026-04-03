import Image from "next/image";
import { Pencil } from "lucide-react";
import { Project } from "@/app/mock-data/projectMockData";
import { ProjectBadge } from "./Projectbadge";

interface ProjectCardProps {
    project: Project;
    onView?: (id: number) => void;
    onEdit?: (id: number) => void;
}

export function ProjectCard({ project, onView, onEdit }: ProjectCardProps) {
    const { id, image, title, location, price, leads, leadChecked, badge, badgeType } = project;

    return (
        <div className="flex bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-200 min-h-[130px]">

            {/* ── Left: Property Image ── */}
            <div className="relative w-[120px] flex-shrink-0">
                <Image
                    src={image}
                    alt={title}
                    fill
                    className="object-cover"
                    sizes="120px"
                />
            </div>

            {/* ── Right: Card Body ── */}
            <div className="flex flex-col flex-1 px-3 py-2.5 relative min-w-0">

                {/* Badge — absolute top-right */}
                <ProjectBadge label={badge ?? ""} type={badgeType} />

                {/* Title */}
                <h3 className="text-[13.5px] font-bold text-gray-900 leading-tight pr-14 mt-0.5">
                    {title}
                </h3>

                {/* Location */}
                <p className="text-[11px] text-gray-400 mt-0.5 leading-tight">
                    {location}
                </p>

                {/* Price */}
                <p className="text-[12.5px] font-bold text-gray-900 mt-1.5">
                    {price}
                </p>

                {/* Leads */}
                {leads != null && (
                    <div className="flex items-center gap-1.5 mt-1">
                        {/* Radio-style circle matching the screenshot */}
                        <span className={[
                            "w-3.5 h-3.5 rounded-full border-[1.5px] flex-shrink-0 flex items-center justify-center",
                            leadChecked
                                ? "border-blue-500 bg-white"
                                : "border-gray-400 bg-white"
                        ].join(" ")}>
                            {leadChecked && (
                                <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                            )}
                        </span>
                        <span className="text-[11px] text-gray-500">
                            <span className="font-semibold text-gray-700">{leads}</span> Leads
                        </span>
                    </div>
                )}

                {/* ── Actions: pinned to bottom-right ── */}
                <div className="flex gap-1.5 mt-auto pt-2 justify-end">
                    <button
                        onClick={() => onView?.(id)}
                        className="h-[26px] px-3 text-[11.5px] font-medium text-gray-600 bg-white border border-gray-200 rounded-md hover:border-gray-300 hover:bg-gray-50 transition-all"
                    >
                        View
                    </button>
                    <button
                        onClick={() => onEdit?.(id)}
                        className="h-[26px] px-3 text-[11.5px] font-medium text-gray-600 bg-white border border-gray-200 rounded-md hover:border-gray-300 hover:bg-gray-50 transition-all flex items-center gap-1"
                    >
                        <Pencil className="w-2.5 h-2.5" />
                        Edit
                    </button>
                </div>

            </div>
        </div>
    );
}