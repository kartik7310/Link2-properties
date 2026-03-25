"use client";

import { useState } from "react";
import {
    Waves,
    Dumbbell,
    Home,
    Baby,
    Trees,
    Trophy,
    Footprints,
    ShieldCheck,
    ChevronLeft,
    ChevronRight,
    Phone
} from "lucide-react";
import PropertyGrid from "./_components/PropertyGrid";
import { allProperties } from "@/app/mock-data/mockData2";
import Breadcrumb from "../_components/Breadcrumb";


// ─── Mock Data ───────────────────────────────────────────────────────────────
const mockData = {
    badges: ["NEW", "RERA Approved", "Contact"],
    startingPrice: "₹Price Lakh",
    bhk: "2 – 4 BHK Available",
    area: "1,000 – 2,000 sq.ft. Area",
    amenitiesCount: "50+ Amenities",
    images: [
        "https://images.unsplash.com/photo-1542362567-b07e54358753?w=1200&q=80",
        "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&q=80",
        "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&q=80",
    ],
    overviewText:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit... sed diam nonummy vih-ih bempus nenmata see aptatenendum culismed compor alichum cuitameopat maoeormit.",
    stats: [
        { label: "Available", value: "2 – 4 BHK", highlight: true },
        { label: "Area", value: "1,000 – 2,000 sq.ft." },
        { label: "Amenities", value: "50+" },
    ],
    propertyDetails: [
        { leftLabel: "Property Type", leftValue: "XYZ Type", rightLabel: "Property Type", rightValue: "" },
        { leftLabel: "2-3 BHK", leftValue: "2, 3, 4 BHK", rightLabel: "Area", rightValue: "1,000 – 2,000 sq.ft." },
        { leftLabel: "Starting Price", leftValue: "₹Price Lakh", rightLabel: "Location / City Name", rightValue: "" },
        { leftLabel: "Status ☑", leftValue: "", rightLabel: "Status", rightValue: "Number of towers. / rera approved" },
    ],
    disclaimer:
        "Disclaimer: Rates and availability are subject to change without notice. Please contact the builder directly for the latest attest information.",
    whatsapp: "+91 98765 43210",
    amenities: [
        { name: "Swimming Pool", icon: <Waves size={16} />, img: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?w=400&q=80" },
        { name: "Gymnasium", icon: <Dumbbell size={16} />, img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&q=80" },
        { name: "Clubhouse", icon: <Home size={16} />, img: "https://images.unsplash.com/photo-1510076857177-74700760beaa?w=400&q=80" },
        { name: "Kids Play Area", icon: <Baby size={16} />, img: "https://images.unsplash.com/photo-1566454544259-f4b94c3d758c?w=400&q=80" },
        { name: "Landscaped Gardens", icon: <Trees size={16} />, img: "https://images.unsplash.com/photo-1558904541-efa8c1968134?w=400&q=80" },
        { name: "Sports Facilities", icon: <Trophy size={16} />, img: "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=400&q=80" },
        { name: "Jogging Track", icon: <Footprints size={16} />, img: "https://images.unsplash.com/photo-1502121900187-359371469ed3?w=400&q=80" },
        { name: "24/7 Security", icon: <ShieldCheck size={16} />, img: "https://images.unsplash.com/photo-1582139329536-e7284fece509?w=400&q=80" },
    ],
};

const TABS = ["OVERVIEW", "AMENITIES", "FLOOR PLANS", "ABOUT BUILDER"];

export default function PropertyDetailPage() {
    const [activeTab, setActiveTab] = useState("OVERVIEW");
    const [currentImg, setCurrentImg] = useState(0);
    const [form, setForm] = useState({ name: "", mobile: "", message: "" });

    const prevImg = () =>
        setCurrentImg((p) => (p - 1 + mockData.images.length) % mockData.images.length);
    const nextImg = () =>
        setCurrentImg((p) => (p + 1) % mockData.images.length);

    return (
        <div className="min-h-screen relative pt-10 pb-10">
            {/* ── Background Sky/Cityscape (Top Only) ── */}
            <div className="absolute top-0 left-0 w-full h-[600px] overflow-hidden -z-10 pointer-events-none">
                <div
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-60"
                    style={{ backgroundImage: `url('https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=1920&q=80')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-b from-[#f0f4f9]/40 via-white/80 to-[#f0f4f9]" />
            </div>

            {/* ── Breadcrumb ── */}
            <div className="-mt-10">
                <Breadcrumb
                    items={[
                        { label: "Home", href: "/" },
                        { label: "Properties", href: "/properties" },
                        { label: "Property Listing" },
                    ]}
                />
            </div>
            <div className="max-w-6xl mx-auto px-4 grid grid-cols-12 gap-6 relative">

                {/* ── LEFT COLUMN ── */}
                <div className="col-span-8 flex flex-col gap-6">

                    {/* Top Row: Gallery & Info */}
                    <div className="bg-white rounded p-4 shadow-sm border border-gray-100 flex gap-6 z-10">
                        {/* Gallery */}
                        <div className="relative w-2/3 aspect-[16/10] bg-gray-100 rounded overflow-hidden group">
                            <img
                                src={mockData.images[currentImg]}
                                alt="property"
                                className="w-full h-full object-cover transition-transform duration-500"
                            />
                            {/* Arrows - Floating Box style (Always Visible) */}
                            <div className="absolute bottom-4 left-4 bg-white/95 p-1.5 rounded-lg flex items-center gap-1 shadow-md z-30 pointer-events-auto">
                                <button onClick={prevImg} className="hover:bg-gray-100 text-gray-800 p-1.5 rounded transition-colors active:scale-95">
                                    <ChevronLeft size={16} />
                                </button>
                                <div className="w-[1px] h-4 bg-gray-200 mx-0.5" />
                                <button onClick={nextImg} className="hover:bg-gray-100 text-gray-800 p-1.5 rounded transition-colors active:scale-95">
                                    <ChevronRight size={16} />
                                </button>
                                <button className="ml-1 text-gray-600 px-2 py-1 text-[11px] font-bold">
                                    {currentImg + 1} / {mockData.images.length}
                                </button>
                            </div>
                        </div>

                        {/* Quick Info */}
                        <div className="w-1/3 flex flex-col pt-2">
                            <div className="flex gap-1.5 flex-wrap mb-4">
                                <span className="bg-[#1e3a5f] text-white text-[10px] font-bold px-3 py-1 rounded">NEW</span>
                                <span className="bg-white text-gray-600 border border-gray-200 text-[10px] font-bold px-3 py-1 rounded">RERA Approved</span>
                                <span className="bg-white text-gray-600 border border-gray-200 text-[10px] font-bold px-3 py-1 rounded">Contact</span>
                            </div>

                            <div className="mb-4">
                                <div className="text-xl font-bold text-gray-900 leading-tight">
                                    Starting {mockData.startingPrice}
                                </div>
                                <div className="text-sm text-gray-600 mt-3 space-y-1">
                                    <div>{mockData.bhk}</div>
                                    <div>{mockData.area}</div>
                                    <div>{mockData.amenitiesCount}</div>
                                </div>
                            </div>

                            <button className="mt-auto w-full bg-[#3b5998] hover:bg-[#2d4373] text-white text-[12px] font-bold py-3.5 rounded tracking-widest transition-all shadow-[0_4px_12px_rgba(59,89,152,0.3)]">
                                CONTACT BUILDER
                            </button>
                        </div>
                    </div>

                    {/* Tabs Row */}
                    <div className="bg-white rounded shadow-sm border border-gray-100 overflow-hidden">
                        <div className="flex border-b border-gray-100">
                            {TABS.map((tab) => (
                                <button
                                    key={tab}
                                    onClick={() => setActiveTab(tab)}
                                    className={`relative px-8 py-4 text-[12px] font-bold tracking-widest transition-all ${activeTab === tab ? "text-[#1e3a5f]" : "text-gray-400 hover:text-gray-600"
                                        }`}
                                >
                                    {tab}
                                    {activeTab === tab && (
                                        <div className="absolute bottom-0 left-8 right-8 h-[2px] bg-[#1e3a5f]" />
                                    )}
                                </button>
                            ))}
                        </div>

                        <div className="p-8">
                            {activeTab === "OVERVIEW" && (
                                <div className="flex flex-col gap-8">
                                    <p className="text-sm text-gray-600 leading-relaxed font-medium">
                                        {mockData.overviewText}
                                    </p>

                                    {/* Stats Grid */}
                                    <div className="grid grid-cols-4 border border-gray-100 rounded overflow-hidden">
                                        {mockData.stats.map((stat, i) => (
                                            <div key={i} className={`flex flex-col items-center justify-center py-5 px-2 border-r border-gray-100 last:border-r-0 ${stat.highlight ? "bg-[#1e3a5f] text-white" : "bg-white text-gray-800"
                                                }`}>
                                                <div className="font-bold text-sm tracking-tight">{stat.value}</div>
                                                <div className={`text-[11px] mt-1 ${stat.highlight ? "text-white/70" : "text-gray-500"}`}>
                                                    {stat.label}
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Property Details */}
                                    <div>
                                        <h3 className="text-[13px] font-bold text-gray-800 uppercase tracking-widest mb-4">
                                            PROPERTY DETAILS
                                        </h3>
                                        <div className="border border-gray-100 rounded overflow-hidden">
                                            <table className="w-full text-[12px] border-collapse">
                                                <tbody>
                                                    {mockData.propertyDetails.map((row, i) => (
                                                        <tr key={i} className="border-b border-gray-100 last:border-b-0">
                                                            <td className="py-3 px-4 bg-[#fcfdfe] text-gray-500 w-[20%] border-r border-gray-100">
                                                                {row.leftLabel}
                                                            </td>
                                                            <td className="py-3 px-4 text-gray-800 font-bold w-[30%] border-r border-gray-100">
                                                                {row.leftValue}
                                                            </td>
                                                            <td className="py-3 px-4 bg-[#fcfdfe] text-gray-500 w-[20%] border-r border-gray-100">
                                                                {row.rightLabel}
                                                            </td>
                                                            <td className="py-3 px-4 text-gray-800 font-bold w-[30%]">
                                                                {row.rightValue}
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>

                                    <p className="text-[10px] text-gray-400 font-medium italic">
                                        {mockData.disclaimer}
                                    </p>
                                </div>
                            )}
                            {activeTab !== "OVERVIEW" && (
                                <div className="text-gray-500 text-sm font-medium h-40 flex items-center justify-center">
                                    Content for {activeTab} will go here.
                                </div>
                            )}
                        </div>
                    </div>

                    {/* AMENITIES SECTION */}
                    {/* <div className="mt-4 w-full">
                        <h2 className="text-[13px] font-bold text-gray-800 uppercase tracking-widest mb-6 px-2 underline underline-offset-8 decoration-[#1e3a5f] decoration-2">
                            AMENITIES
                        </h2>
                        <div className="grid grid-cols-4 gap-4 px-2">
                            {mockData.amenities.map((item, i) => (
                                <div key={i} className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden flex flex-col group hover:shadow-md transition-shadow">
                                    <div className="h-28 overflow-hidden">
                                        <img src={item.img} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                    </div>
                                    <div className="p-3 flex items-center gap-3 bg-white">
                                        <div className="p-2 bg-[#f0f4f9] rounded-md text-[#1e3a5f]">
                                            {item.icon}
                                        </div>
                                        <span className="text-[11px] font-bold text-gray-700 tracking-tight">
                                            {item.name}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div> */}

                    {/* properties section */}

                </div>

                {/* ── RIGHT COLUMN (Sidebar) ── */}
                <div className="col-span-4 flex flex-col gap-6">

                    {/* Contact Form */}
                    <div className="bg-white rounded shadow-sm border border-gray-100 p-6 flex flex-col">
                        <h3 className="text-center text-[12px] font-bold text-gray-800 uppercase tracking-[2px] mb-6">
                            CONTACT BUILDER
                        </h3>

                        <div className="space-y-4 mb-6">
                            <input
                                type="text"
                                placeholder="Your Name"
                                className="w-full h-11 border border-gray-200 rounded px-4 text-xs font-medium outline-none focus:border-[#1e3a5f] transition-colors placeholder:text-gray-400"
                            />
                            <input
                                type="tel"
                                placeholder="Your Mobile"
                                className="w-full h-11 border border-gray-200 rounded px-4 text-xs font-medium outline-none focus:border-[#1e3a5f] transition-colors placeholder:text-gray-400"
                            />
                            <textarea
                                placeholder="Your Message"
                                rows={4}
                                className="w-full border border-gray-200 rounded p-4 text-xs font-medium outline-none focus:border-[#1e3a5f] transition-colors placeholder:text-gray-400 resize-none"
                            />
                        </div>

                        <button className="w-full bg-[#243b6e] hover:bg-[#1e3a5f] text-white text-[11px] font-bold py-3.5 rounded tracking-widest transition-all mb-6">
                            SEND INQUIRY
                        </button>

                        <div className="flex items-center gap-4 bg-[#f8fafc] p-4 rounded border border-gray-100 group cursor-pointer hover:border-[#1e3a5f] transition-colors">
                            <div className="w-12 h-12 bg-[#243b6e] rounded-full flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform">
                                <Phone size={20} fill="white" />
                            </div>
                            <div className="flex flex-col">
                                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">WHATSAPP US</span>
                                <span className="text-sm font-bold text-[#1e3a5f]">{mockData.whatsapp}</span>
                            </div>
                        </div>
                    </div>

                    {/* Download Brochure */}
                    <div className="bg-white rounded shadow-sm border border-gray-100 p-6 flex flex-col">
                        <h3 className="text-center text-[11px] font-bold text-gray-800 uppercase tracking-[2px] mb-6">
                            DOWNLOAD BROCHURE
                        </h3>

                        <div className="border-[2px] border-dashed border-gray-200 rounded-lg p-5 flex items-center gap-4 mb-6 cursor-pointer hover:border-[#1e3a5f] hover:bg-gray-50 transition-all group">
                            <div className="w-14 h-14 bg-gray-100 rounded flex flex-col items-center justify-center text-gray-400 group-hover:bg-[#1e3a5f] group-hover:text-white transition-colors">
                                <ChevronRight size={32} className="rotate-90" />
                                <div className="h-1 w-6 bg-current rounded-full -mt-2" />
                            </div>
                            <div className="flex flex-col">
                                <span className="text-[11px] font-black text-gray-800 leading-tight uppercase tracking-tighter">PROPERTY</span>
                                <span className="text-[11px] font-black text-gray-800 leading-tight uppercase tracking-tighter">BROCHURE</span>
                            </div>
                        </div>

                        <button className="w-full bg-[#1e3a5f] hover:bg-[#16304f] text-white text-[12px] font-bold py-4 rounded tracking-[2px] transition-all shadow-lg active:scale-95">
                            BOOK NOW
                        </button>
                    </div>

                </div>
            </div>

            <div className="max-w-6xl mx-auto px-6 py-8">
                <h2 className="text-[13px] font-bold text-gray-800 uppercase tracking-widest mb-6 px-2 underline underline-offset-8 decoration-[#1e3a5f] decoration-2">Properties you may like</h2>
                <PropertyGrid properties={allProperties} />
            </div>
        </div>
    );
}