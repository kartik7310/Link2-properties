import Image from "next/image";
import { Pencil } from "lucide-react";

export default function ProjectCard({ project }: any) {
    return (
        <div className="bg-white border rounded-xl overflow-hidden shadow-sm flex flex-col">

            {/* Image */}
            <div className="relative w-full h-[140px]">
                <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover"
                />
            </div>

            {/* Content */}
            <div className="p-4 flex flex-col flex-1">

                {/* Title */}
                <h3 className="text-base font-semibold text-gray-800 line-clamp-1">
                    {project.title}
                </h3>

                {/* Location */}
                <p className="text-sm text-gray-500 mt-1 line-clamp-1">
                    {project.location}
                </p>

                {/* Price */}
                <p className="text-sm font-semibold mt-2 min-h-[20px]">
                    {project.price}
                </p>

                {/* Buttons */}
                <div className="flex gap-2 mt-3">

                    <button className="flex-1 border rounded-md py-1 text-sm text-gray-700 hover:bg-gray-50">
                        View
                    </button>

                    <button className="flex items-center justify-center gap-1 flex-1 border rounded-md py-1 text-sm text-gray-700 hover:bg-gray-50">
                        <Pencil size={14} />
                        Edit
                    </button>

                </div>

            </div>
        </div>
    );
}