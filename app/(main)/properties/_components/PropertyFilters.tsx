"use client";
import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { cities, propertyTypes, budgets } from "@/app/mock-data/mockPropertyDetilsData.ts";

export default function PropertyFilters({ onFilter }: any) {
    const searchParams = useSearchParams();

    const [city, setCity] = useState(searchParams.get("city") || "");
    const [type, setType] = useState(() => {
        const pType = searchParams.get("propertyType");
        const lType = searchParams.get("listingType");
        const category = searchParams.get("category");

        if (pType === "APARTMENT") return "Apartment";
        if (pType === "VILLA") return "Villa";
        if (pType === "PLOT") return "Plot";
        if (lType === "COMMERCIAL") {
            if (category === "OFFICE_SPACE") return "Office Space";
            return "Commercial";
        }
        return "";
    });
    
    const [budget, setBudget] = useState(() => {
        const min = searchParams.get("minPrice");
        const max = searchParams.get("maxPrice");

        if (max === "5000000" && !min) return "Under ₹50 Lakhs";
        if (min === "5000000" && max === "10000000") return "₹50L - ₹1 Cr";
        if (min === "10000000" && max === "20000000") return "₹1 Cr - ₹2 Cr";
        if (min === "20000000" && max === "50000000") return "₹2 Cr - ₹5 Cr";
        if (min === "50000000") return "Above ₹5 Cr";
        return "";
    });

    // Update local state when URL changes
    useEffect(() => {
        setCity(searchParams.get("city") || "");
        // (Similar mapping logic for type and budget could be extracted to a helper if needed)
    }, [searchParams]);

    function handleApply() {
        // Map property type to backend values
        let mappedType = type;
        let listingType = "";
        let category = "";

        if (type === "Apartment") mappedType = "APARTMENT";
        else if (type === "Villa") mappedType = "VILLA";
        else if (type === "Plot") mappedType = "PLOT";
        else if (type === "Commercial") {
            listingType = "COMMERCIAL";
            mappedType = "";
        } else if (type === "Office Space") {
            listingType = "COMMERCIAL";
            category = "OFFICE_SPACE";
            mappedType = "";
        } else if (type === "Shop") {
            listingType = "COMMERCIAL";
            mappedType = "";
        }

        // Map budget to minPrice/maxPrice
        let minPrice = "";
        let maxPrice = "";
        if (budget === "Under ₹50 Lakhs") {
            maxPrice = "5000000";
        } else if (budget === "₹50L - ₹1 Cr") {
            minPrice = "5000000";
            maxPrice = "10000000";
        } else if (budget === "₹1 Cr - ₹2 Cr") {
            minPrice = "10000000";
            maxPrice = "20000000";
        } else if (budget === "₹2 Cr - ₹5 Cr") {
            minPrice = "20000000";
            maxPrice = "50000000";
        } else if (budget === "Above ₹5 Cr") {
            minPrice = "50000000";
        }

        onFilter({
            city,
            propertyType: mappedType,
            listingType,
            category,
            minPrice,
            maxPrice
        });
    }

    function handleReset() {
        setCity("");
        setType("");
        setBudget("");
        onFilter({});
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