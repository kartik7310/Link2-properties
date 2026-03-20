"use client";

import { Home, Users, Calendar, Tag, BarChart3 } from "lucide-react";
import StatsCard from "./StatsCard";

export default function StatsSection() {
    return (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-8 bg-white p-4 rounded-xl shadow-sm border border-slate-100">

            <StatsCard
                icon={Home}
                value="5"
                label="Live Projects"
                sub="5"
                bg="#eef2ff"
                iconColor="text-blue-500"
            />

            <StatsCard
                icon={Users}
                value="12"
                label="New Leads"
                sub="+3.6%"
                bg="#ecfdf5"
                iconColor="text-green-500"
            />

            <StatsCard
                icon={Calendar}
                value="3"
                label="Meetings"
                sub="Today"
                bg="#f5f3ff"
                iconColor="text-purple-500"
            />

            <StatsCard
                icon={Tag}
                value="₹ 2.5 Cr"
                label="Total Sales"
                sub=""
                bg="#eef2ff"
                iconColor="text-blue-500"
            />

            <StatsCard
                icon={BarChart3}
                value="₹ 2.5 Cr"
                label="Total Sales"
                sub=""
                bg="#fef3c7"
                iconColor="text-yellow-500"
            />

        </div>
    );
}