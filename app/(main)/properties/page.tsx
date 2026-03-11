"use client";
import { useState } from "react";
import Breadcrumb from "./_components/Breadcrumb";
import PropertyFilters from "./_components/PropertyFilters";
import PropertyGrid from "./_components/PropertyGrid";
import Pagination from "./_components/Pagination";
// import Footer from "../components/Footer";

import { allProperties, TOTAL_PAGES } from "../../mock-data/mockPropertyDetilsData.ts";
const ITEMS_PER_PAGE = 9;

export default function PropertiesPage() {
    const [currentPage, setCurrentPage] = useState(1);
    const displayProperties = allProperties.slice(0, ITEMS_PER_PAGE);

    function handleFilter(filters: any) {
        setCurrentPage(1);
        console.log("Filters:", filters);
    }

    function handlePageChange(page: any) {
        setCurrentPage(page);
        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    return (
        <main className="min-h-screen bg-white mt-17">

            {/* Breadcrumb bar */}
            <Breadcrumb
                items={[
                    { label: "Home", href: "/" },
                    { label: "View All Properties" },
                ]}
            />

            {/* Main content area */}
            <div className="max-w-6xl mx-auto px-6 py-8">

                {/* Page heading */}
                <h1 className="text-2xl font-black text-gray-900 tracking-wide mb-5">
                    VIEW ALL PROPERTIES
                </h1>

                {/* Filters bar */}
                <div className="mb-8">
                    <PropertyFilters onFilter={handleFilter} />
                </div>

                {/* Property cards grid */}
                <PropertyGrid properties={displayProperties} />

                {/* Pagination */}
                <Pagination
                    currentPage={currentPage}
                    totalPages={TOTAL_PAGES}
                    onPageChange={handlePageChange}
                />
            </div>



        </main>
    );
}