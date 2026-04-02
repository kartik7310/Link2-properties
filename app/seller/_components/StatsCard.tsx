import React from "react";

export default function StatsCard({
    icon: Icon,
    value,
    label,
    sub,
    bg,
    iconColor,
}: any) {
    return (
        <div
            className="flex items-center gap-4 p-5 rounded-xl shadow-sm h-[90px] hover:shadow-md transition"
            style={{ backgroundColor: bg }}
        >
            {/* Icon */}
            <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-white/70 shrink-0">
                <Icon size={20} className={iconColor} />
            </div>

            {/* Content */}
            <div className="flex flex-col justify-center leading-tight">

                <span className="text-xl font-semibold text-gray-900">
                    {value}
                </span>

                <span className="text-sm text-gray-600">
                    {label}
                </span>

                {/* Reserve space even if sub doesn't exist */}
                <span className="text-xs text-red-500 min-h-[14px]">
                    {sub || ""}
                </span>

            </div>
        </div>
    );
}