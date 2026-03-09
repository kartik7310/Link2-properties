"use client";
import { useState } from "react";
// import { cities, propertyTypes, budgets } from "../../mock-data/mockPropertyDetilsData";
import { cities, propertyTypes, budgets } from "@/app/mock-data/mockPropertyDetilsData.ts";
// ============================================================
// PROPERTY FILTERS COMPONENT
// Matches image exactly:
// - 3 bordered dropdowns: City | Property Type | Budget
// - Orange "APPLY FILTERS" button
// - Navy "RESET" button
// ============================================================

export default function PropertyFilters({ onFilter }: any) {
    const [city, setCity] = useState("");
    const [type, setType] = useState("");
    const [budget, setBudget] = useState("");

    function handleApply() {
        // TODO: Pass filters to parent or call API
        // onFilter({ city, type, budget });
        console.log("Filters applied:", { city, type, budget });
    }

    function handleReset() {
        setCity("");
        setType("");
        setBudget("");
        // TODO: onFilter({}) to reset listing
    }

    return (
        <div className="grid grid-cols-2 sm:flex sm:flex-row sm:flex-wrap sm:items-center gap-3">

            {/* City Dropdown */}
            <div className="relative flex items-center border border-gray-300 rounded bg-white min-w-[160px]">
                <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full pl-4 pr-8 py-2.5 text-sm text-gray-600 focus:outline-none appearance-none bg-transparent cursor-pointer"
                >
                    <option value="">City</option>
                    {cities.map((c) => (
                        <option key={c} value={c}>{c}</option>
                    ))}
                </select>
                <span className="absolute right-3 text-gray-400 text-xs pointer-events-none">▼</span>
            </div>

            {/* Property Type Dropdown */}
            <div className="relative flex items-center border border-gray-300 rounded bg-white min-w-[175px]">
                <select
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                    className="w-full pl-4 pr-8 py-2.5 text-sm text-gray-600 focus:outline-none appearance-none bg-transparent cursor-pointer"
                >
                    <option value="">Property Type</option>
                    {propertyTypes.map((t) => (
                        <option key={t} value={t}>{t}</option>
                    ))}
                </select>
                <span className="absolute right-3 text-gray-400 text-xs pointer-events-none">▼</span>
            </div>

            {/* Budget Dropdown */}
            <div className="relative flex items-center border border-gray-300 rounded bg-white min-w-[160px]">
                <select
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="w-full pl-4 pr-8 py-2.5 text-sm text-gray-600 focus:outline-none appearance-none bg-transparent cursor-pointer"
                >
                    <option value="">Budget</option>
                    {budgets.map((b) => (
                        <option key={b} value={b}>{b}</option>
                    ))}
                </select>
                <span className="absolute right-3 text-gray-400 text-xs pointer-events-none">▼</span>
            </div>

            {/* APPLY FILTERS — Orange button */}
            <button
                onClick={handleApply}
                className="px-6 py-2.5 text-sm font-bold text-white rounded tracking-wide transition-opacity hover:opacity-90"
                style={{ backgroundColor: "#E87722" }}
            >
                APPLY FILTERS
            </button>

            {/* RESET — Navy button */}
            <button
                onClick={handleReset}
                className="px-6 py-2.5 text-sm font-bold text-white rounded tracking-wide transition-opacity hover:opacity-90"
                style={{ backgroundColor: "#1a3c6e" }}
            >
                RESET
            </button>
        </div>
    );
}