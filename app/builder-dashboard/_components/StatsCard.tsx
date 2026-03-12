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
            className="flex items-center gap-4 p-4 rounded-xl shadow-sm"
            style={{ backgroundColor: bg }}
        >
            <div className={`p-3 rounded-lg bg-white/60`}>
                <Icon size={22} className={iconColor} />
            </div>

            <div>
                <p className="text-lg font-semibold text-gray-800">{value}</p>
                <p className="text-sm text-gray-600">{label}</p>
                {sub && <p className="text-xs text-red-500 mt-1">{sub}</p>}
            </div>
        </div>
    );
}