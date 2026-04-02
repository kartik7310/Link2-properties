"use client";

import { useState } from "react";
import SellerSidebar from "./_components/Sidebar";
import SellerNavbar from "./_components/Navbar";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function SellerDashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    return (
        <ProtectedRoute allowedRoles={["SELLER"]}>
            <div className="flex h-screen bg-gray-50/50 overflow-hidden">
                {/* Sidebar */}
                <SellerSidebar 
                    isOpen={isSidebarOpen} 
                    onClose={() => setIsSidebarOpen(false)} 
                />

                {/* Main Content Area */}
                <div className="flex-1 flex flex-col overflow-hidden relative">
                    {/* Top Navbar */}
                    <SellerNavbar onMenuClick={() => setIsSidebarOpen(true)} />

                    {/* Content Scroll Area */}
                    <main className="flex-1 overflow-y-auto p-4 md:p-8">
                        <div className="max-w-7xl mx-auto min-h-full">
                            {children}
                        </div>
                    </main>
                </div>
            </div>
        </ProtectedRoute>
    );
}

