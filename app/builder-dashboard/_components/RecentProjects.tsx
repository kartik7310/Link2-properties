import ProjectCard from "./ProjectCard";
import { recentProjects } from "../mock-data/dashboardData";

export default function RecentProjects() {
    return (
        <div className="bg-white rounded-xl border p-6 shadow-sm">

            {/* Header */}
            <div className="flex justify-between items-center mb-5">
                <h2 className="text-lg font-semibold text-gray-800">
                    Recent Projects
                </h2>

                <button className="text-blue-600 text-sm font-medium hover:underline">
                    View All
                </button>
            </div>

            {/* Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {recentProjects.map((project) => (
                    <ProjectCard key={project.id} project={project} />
                ))}
            </div>

            {/* Add Property */}
            <div className="flex justify-center mt-6">
                <button className="bg-blue-600 text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-blue-700">
                    + Add New Property
                </button>
            </div>

        </div>
    );
}