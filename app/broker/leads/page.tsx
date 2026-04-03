"use client";

import { useState, useMemo, useEffect } from "react";
import { ChevronDown, ChevronRight, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { StatusBadge } from "./_components/Statusbadge";
import { MOCK_LEADS, Lead, TabFilter } from "@/app/mock-data/mockLeadData";

const TABS: TabFilter[] = ["All", "New", "Contacted", "Interested", "Not Interested"];
const ROWS_PER_PAGE = 10;

export default function LeadsPage() {
    const [activeTab, setActiveTab] = useState<TabFilter>("All");
    const [selected, setSelected] = useState<Set<number>>(new Set());
    const [page, setPage] = useState(0);

    // Header Filter State
    const [filterOpen, setFilterOpen] = useState(false);
    const [statusFilter, setStatusFilter] = useState<string[]>([]);

    // Filtering Logic (Tab + Header Filter)
    const filtered = useMemo(() => {
        let data = MOCK_LEADS;

        if (activeTab !== "All") {
            data = data.filter((l: Lead) => l.status === activeTab);
        }

        if (statusFilter.length > 0) {
            data = data.filter((l: Lead) => statusFilter.includes(l.status));
        }

        return data;
    }, [activeTab, statusFilter]);

    // Reset page when filter changes
    useEffect(() => {
        setPage(0);
    }, [activeTab, statusFilter]);

    const totalPages = Math.ceil(filtered.length / ROWS_PER_PAGE);
    const paginated = filtered.slice(page * ROWS_PER_PAGE, (page + 1) * ROWS_PER_PAGE);

    const allChecked =
        paginated.length > 0 && paginated.every((l) => selected.has(l.id));

    const toggleAll = () => {
        setSelected((prev) => {
            const next = new Set(prev);
            if (allChecked) {
                paginated.forEach((l) => next.delete(l.id));
            } else {
                paginated.forEach((l) => next.add(l.id));
            }
            return next;
        });
    };

    const toggleOne = (id: number) => {
        setSelected((prev) => {
            const next = new Set(prev);
            next.has(id) ? next.delete(id) : next.add(id);
            return next;
        });
    };

    const handleTabChange = (tab: TabFilter) => {
        setActiveTab(tab);
        setSelected(new Set());
    };

    return (
        <div className="min-h-screen bg-[#F4F5F9] -mt-5">
            <div className="max-w-[980px] mx-auto px-6 py-9">

                {/* Header */}
                <div className="flex items-center justify-between mb-5">
                    <h1 className="text-[22px] font-bold text-gray-900 tracking-tight">
                        Leads
                    </h1>

                    <div className="flex items-center gap-2.5">
                        {/* Filter Dropdown */}
                        <div className="relative">
                            <button
                                onClick={() => setFilterOpen(!filterOpen)}
                                className="flex items-center cursor-pointer gap-1.5 h-[36px] px-4 bg-white border border-gray-200 rounded-lg text-[13px] font-medium text-gray-600 hover:border-gray-300 transition-all"
                            >
                                Filter
                                <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
                            </button>

                            {filterOpen && (
                                <div className="absolute right-0 mt-2 w-44 bg-white border border-gray-200 rounded-lg shadow-md p-3 z-50">
                                    {["New", "Contacted", "Interested", "Not Interested"].map((status) => (
                                        <label key={status} className="flex items-center gap-2 text-[13px] text-gray-600 mb-2 cursor-pointer">
                                            <input
                                                type="checkbox"
                                                checked={statusFilter.includes(status)}
                                                onChange={() => {
                                                    setStatusFilter((prev) =>
                                                        prev.includes(status)
                                                            ? prev.filter((s) => s !== status)
                                                            : [...prev, status]
                                                    );
                                                }}
                                            />
                                            {status}
                                        </label>
                                    ))}
                                </div>
                            )}
                        </div>

                        <button className="h-[36px] px-4 cursor-pointer bg-white border border-gray-200 rounded-lg text-[13px] font-medium text-gray-600 hover:border-gray-300 transition-all">
                            Assign to Agent
                        </button>

                        <button className="h-[36px] px-4 cursor-pointer bg-blue-600 hover:bg-blue-700 text-white text-[13px] font-semibold rounded-lg transition-colors">
                            Import Leads
                        </button>
                    </div>
                </div>

                {/* Tabs */}
                <div className="flex gap-0 border-b border-gray-200 -mt-2">
                    {TABS.map((tab) => (
                        <button
                            key={tab}
                            onClick={() => handleTabChange(tab)}
                            className={cn(
                                "px-4 py-2 text-[13px] font-medium transition-all border-b-2 -mb-px cursor-pointer",
                                activeTab === tab
                                    ? "text-blue-600 border-blue-600"
                                    : "text-gray-500 border-transparent hover:text-gray-700"
                            )}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {/* Table */}
                <div className="bg-white rounded-xl shadow-sm overflow-hidden mt-4">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-gray-100">
                                <th className="w-10 pl-4 py-3">
                                    <input
                                        type="checkbox"
                                        checked={allChecked}
                                        onChange={toggleAll}
                                        className="w-3.5 h-3.5 rounded border-gray-300 accent-blue-600 cursor-pointer"
                                    />
                                </th>

                                <th className="py-3 pr-4 text-left">
                                    <span className="text-[12px] font-semibold text-gray-500">Date</span>
                                </th>

                                {["Lead Name", "Phone Number", "Property", "Status", "Source"].map((col) => (
                                    <th
                                        key={col}
                                        className="py-3 pr-4 text-left text-[12px] font-semibold text-gray-500 whitespace-nowrap"
                                    >
                                        {col}
                                    </th>
                                ))}
                            </tr>
                        </thead>

                        <tbody>
                            {paginated.length > 0 ? (
                                paginated.map((lead, i) => (
                                    <tr
                                        key={`${lead.id}-${i}`}
                                        className={cn(
                                            "border-b border-gray-50 hover:bg-gray-50/60 transition-colors",
                                            i === paginated.length - 1 && "border-b-0"
                                        )}
                                    >
                                        <td className="pl-4 py-3.5">
                                            <input
                                                type="checkbox"
                                                checked={selected.has(lead.id)}
                                                onChange={() => toggleOne(lead.id)}
                                                className="w-3.5 h-3.5 rounded border-gray-300 accent-blue-600 cursor-pointer"
                                            />
                                        </td>
                                        <td className="py-3.5 pr-4 text-[12.5px] text-gray-400 whitespace-nowrap">
                                            {lead.date}
                                        </td>
                                        <td className="py-3.5 pr-4 text-[13px] font-bold text-gray-900 whitespace-nowrap">
                                            {lead.name}
                                        </td>
                                        <td className="py-3.5 pr-4 text-[12.5px] text-gray-500 whitespace-nowrap">
                                            {lead.phone}
                                        </td>
                                        <td className="py-3.5 pr-4 text-[12.5px] text-gray-500 whitespace-nowrap">
                                            {lead.property}
                                        </td>
                                        <td className="py-3.5 pr-4">
                                            <StatusBadge status={lead.status} />
                                        </td>
                                        <td className="py-3.5 pr-4 text-[12.5px] text-gray-500">
                                            {lead.source}
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={7} className="py-16 text-center text-[13px] text-gray-400">
                                        No leads found
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>

                    {/* Pagination */}
                    <div className="flex items-center justify-end gap-1.5 px-4 py-3 border-t border-gray-100">
                        <button
                            onClick={() => setPage(0)}
                            className="w-7 h-7 flex items-center justify-center rounded border border-gray-200 hover:bg-gray-50"
                        >
                            <X className="w-3 h-3 text-gray-400" />
                        </button>

                        <button className="w-7 h-7 flex items-center justify-center rounded border border-blue-500 bg-white text-[12px] font-semibold text-blue-600">
                            {page + 1}
                        </button>

                        <button
                            onClick={() => setPage((p) => Math.min(p + 1, totalPages - 1))}
                            disabled={page >= totalPages - 1}
                            className="w-7 h-7 flex items-center justify-center rounded border border-gray-200 hover:bg-gray-50 disabled:opacity-40"
                        >
                            <ChevronRight className="w-3.5 h-3.5 text-gray-500" />
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );
}