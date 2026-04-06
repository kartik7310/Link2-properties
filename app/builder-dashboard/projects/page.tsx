"use client";

import { useState, useMemo, useEffect } from "react";
import { Search, Plus, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import ProjectCard from "../_components/ProjectCard";
import { Project } from "@/app/mock-data/projectMockData";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";

type TabValue = "ALL" | "LIVE" | "DRAFT";

const TABS: { label: string; value: TabValue }[] = [
    { label: "All", value: "ALL" },
    { label: "Live", value: "LIVE" },
    { label: "Draft", value: "DRAFT" },
];

export default function MyProjectsPage() {
    const router = useRouter();
    const [activeTab, setActiveTab] = useState<TabValue>("ALL");
    const [search, setSearch] = useState("");
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProjects = async () => {
            try {
                const data = await api("/properties/my");
                setProjects(data);
            } catch (error) {
                console.error("Error fetching projects:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchProjects();
    }, []);

    const filtered = useMemo(() => {
        return projects.filter((p) => {
            const matchesTab =
                activeTab === "ALL" ||
                (activeTab === "LIVE" && (p.status === "LIVE" || p.status === "PUBLISHED")) ||
                (activeTab === "DRAFT" && p.status === "DRAFT");
            const matchesSearch =
                search.trim() === "" ||
                p.title.toLowerCase().includes(search.toLowerCase()) ||
                p.location?.city?.toLowerCase().includes(search.toLowerCase());
            return matchesTab && matchesSearch;
        });
    }, [projects, activeTab, search]);

    const handleView = (id: string) => {
        router.push(`/properties/${id}`);
    };

    const handleEdit = (id: string) => {
        router.push(`/builder-dashboard/add-property?id=${id}`);
    };

    const handleAddNew = () => {
        router.push("/builder-dashboard/add-property");
    };

    return (
        <div className="min-h-screen bg-[#F4F5F9] ">
            <div className="max-w-[980px] mx-auto px-6 py-9">

                {/* ── Header ── */}
                <div className="flex items-center justify-between -mt-5">
                    <h1 className="text-[22px] font-bold text-gray-900 tracking -mt-2">
                        My Projects
                    </h1>

                    <div className="flex items-center gap-3">
                        {/* Search */}
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-[15px] h-[15px] text-gray-400 pointer-events-none" />
                            <input
                                type="text"
                                placeholder="Search projects..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="h-[38px] pl-9 pr-3.5 w-52 text-[13.5px] bg-white border border-gray-200 rounded-lg text-gray-700 placeholder:text-gray-400 outline-none focus:border-blue-500 transition-colors"
                            />
                        </div>

                        {/* Add Button */}
                        <button
                            onClick={handleAddNew}
                            className="flex items-center gap-1.5 h-[38px] cursor-pointer px-4 bg-blue-600 hover:bg-blue-700 text-white text-[13.5px] font-semibold rounded-lg transition-colors whitespace-nowrap"
                        >
                            <Plus className="w-[14px] h-[14px] " strokeWidth={2.5} />
                            Add New Property
                        </button>
                    </div>
                </div>

                {/* ── Tabs ── */}
                <div className="flex gap-1.5 mb-5">
                    {TABS.map((tab) => (
                        <button
                            key={tab.value}
                            onClick={() => setActiveTab(tab.value)}
                            className={cn(
                                "h-8 px-4 text-[13px] font-medium rounded-md border transition-all cursor-pointer",
                                activeTab === tab.value
                                    ? "bg-gray-900 text-white border-gray-900"
                                    : "bg-white text-gray-500 border-gray-200 hover:border-gray-400 hover:text-gray-700"
                            )}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* ── Grid ── */}
                {loading ? (
                    <div className="flex justify-center py-24">
                        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
                    </div>
                ) : filtered.length > 0 ? (
                    <div className="grid grid-cols-2 gap-4 border border-gray-200 bg-white rounded-lg p-7">
                        {filtered.map((project) => (
                            <ProjectCard
                                key={project._id}
                                project={project}
                                onView={handleView}
                                onEdit={handleEdit}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center py-24 text-gray-400">
                        <p className="text-base font-medium">No projects found</p>
                        <p className="text-sm mt-1">Try a different search or tab</p>
                    </div>
                )}

            </div>
        </div>
    );
}