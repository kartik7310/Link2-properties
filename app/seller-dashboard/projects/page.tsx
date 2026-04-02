"use client";

import { Briefcase, LayoutGrid, List } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function MyProjectsPage() {
    return (
        <div className="space-y-8 animate-slideUp">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-100 pb-6">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 tracking-tight">My Projects</h1>
                    <p className="text-gray-500 text-lg mt-1">Track and manage your ongoing real estate projects.</p>
                </div>
                <div className="flex items-center gap-2">
                    <Button variant="outline" className="flex items-center gap-2 rounded-xl text-gray-600 hover:text-blue-600"><LayoutGrid size={18} />Grid</Button>
                    <Button variant="ghost" className="flex items-center gap-2 rounded-xl text-gray-400"><List size={18} />List</Button>
                </div>
            </div>

            {/* Project List Placeholder */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                    { name: "Grand Residency", units: "45 Units", progress: 75, date: "May 2026" },
                    { name: "Skyline Heights", units: "120 Units", progress: 30, date: "Dec 2027" },
                    { name: "Emerald Gardens", units: "20 Villas", progress: 95, date: "Completed" },
                ].map((project, i) => (
                    <div key={i} className="bg-white rounded-[2rem] border border-gray-100 shadow-sm overflow-hidden p-8 hover:shadow-md transition-shadow group">
                        <div className="flex items-center justify-between mb-6">
                            <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 group-hover:scale-110 transition-transform">
                                <Briefcase size={24} />
                            </div>
                            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-none border border-gray-50 px-2 py-1 rounded-full">Project</span>
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">{project.name}</h3>
                        <p className="text-gray-500 text-sm mb-6">{project.units} • Ends {project.date}</p>
                        
                        <div className="space-y-2">
                           <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider">
                                <span className="text-gray-400">Construction</span>
                                <span className="text-blue-600 font-bold">{project.progress}%</span>
                           </div>
                           <div className="w-full h-2 bg-gray-50 rounded-full overflow-hidden">
                                <div className="h-full bg-blue-500 transition-all duration-1000" style={{ width: `${project.progress}%` }}></div>
                           </div>
                        </div>
                    </div>
                ))}
            </div>
            
            <div className="bg-gray-50/50 rounded-[2rem] p-12 border border-gray-100 text-center">
                <Button className="bg-white text-gray-900 border border-gray-200 hover:bg-gray-50 rounded-xl px-8 shadow-sm">View All Project Details</Button>
            </div>
        </div>
    );
}
