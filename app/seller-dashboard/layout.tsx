"use client";

import ProtectedRoute from "@/components/ProtectedRoute";

export default function SellerDashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <ProtectedRoute allowedRoles={["SELLER"]}>
            {children}
        </ProtectedRoute>
    );
}
