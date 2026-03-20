"use client";

import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    CartesianGrid,
    Area,
    AreaChart,
} from "recharts";

import {
    Card,
    CardHeader,
    CardTitle,
    CardContent,
} from "@/components/ui/card";

const data = [
    { month: "J", leads: 1100, revenue: 900 },
    { month: "F", leads: 1250, revenue: 1000 },
    { month: "M", leads: 1150, revenue: 1100 },
    { month: "A", leads: 1400, revenue: 1200 },
    { month: "M", leads: 1600, revenue: 1300 },
    { month: "J", leads: 1300, revenue: 1700 },
];
import { UserIcon } from "lucide-react";
export default function AnalyticsOverview() {
    return (
        <Card className="w-full lg:w-[420px] rounded-2xl shadow-sm">

            <CardHeader className="pb-2">
                <CardTitle className="text-lg font-semibold">
                    Analytics Overview
                </CardTitle>
            </CardHeader>

            <CardContent>

                {/* Legend */}
                <div className="flex items-center gap-2 mb-3 text-sm text-gray-600">
                    <span className="w-3 h-3 rounded-full bg-blue-500"></span>
                    Leads
                </div>

                <ResponsiveContainer width="100%" height={200}>
                    <AreaChart data={data}>

                        <defs>
                            <linearGradient id="blueGradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#2563eb" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                            </linearGradient>

                            <linearGradient id="greenGradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                            </linearGradient>
                        </defs>

                        <CartesianGrid strokeDasharray="3 3" vertical={false} />

                        <XAxis
                            dataKey="month"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fontSize: 12 }}
                        />

                        <YAxis
                            axisLine={false}
                            tickLine={false}
                            tick={{ fontSize: 12 }}
                        />

                        <Tooltip />

                        <Area
                            type="monotone"
                            dataKey="leads"
                            stroke="#2563eb"
                            fill="url(#blueGradient)"
                            strokeWidth={3}
                            dot={false}
                        />

                        <Area
                            type="monotone"
                            dataKey="revenue"
                            stroke="#10b981"
                            fill="url(#greenGradient)"
                            strokeWidth={3}
                            dot={false}
                        />

                    </AreaChart>
                </ResponsiveContainer>

                {/* Bottom stats */}
                <div className="flex flex-col sm:flex-row justify-between gap-4 border-t pt-4 mt-4">

                    <div className="flex items-center gap-3">
                        <div className="text-blue-500 text-xl">
                            <UserIcon />
                        </div>
                        <div>
                            <p className="text-xl font-semibold">428</p>
                            <p className="text-sm text-gray-500">
                                Total Leads <span className="text-green-500">+4%</span>
                            </p>
                        </div>
                    </div>

                    <div>
                        <p className="text-xl font-semibold">₹ 7.8 Cr</p>
                        <p className="text-sm text-gray-500">
                            Sales Revenue
                        </p>
                    </div>

                </div>

                <div className="mt-4 text-right">
                    <button className="text-blue-600 text-sm font-medium">
                        View Detailed Report →
                    </button>
                </div>

            </CardContent>
        </Card>
    );
}