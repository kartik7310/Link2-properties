"use client";

import { useState, useEffect, useCallback } from "react";
import { useParams } from "next/navigation";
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
    Phone,
    User,
    Layout
} from "lucide-react";
import PropertyGrid from "./_components/PropertyGrid";
import { allProperties as mockAllProperties } from "@/app/mock-data/mockData2";
import Breadcrumb from "../_components/Breadcrumb";
import { api } from "@/lib/api";
import { toast } from "sonner";

const TABS = ["OVERVIEW", "AMENITIES", "FLOOR PLANS", "ABOUT BUILDER"];

// Amenities Icon Mapping
const amenityIcons: Record<string, any> = {
    "Swimming Pool": <Waves size={16} />,
    "Gym": <Dumbbell size={16} />,
    "Gymnasium": <Dumbbell size={16} />,
    "Club House": <Home size={16} />,
    "Clubhouse": <Home size={16} />,
    "Kids Play Area": <Baby size={16} />,
    "Green Space": <Trees size={16} />,
    "Landscaped Gardens": <Trees size={16} />,
    "Sports Facilities": <Trophy size={16} />,
    "Jogging Track": <Footprints size={16} />,
    "Security Guard": <ShieldCheck size={16} />,
    "24/7 Security": <ShieldCheck size={16} />,
    "Parking Lot": <Home size={16} />, // Fallback icon
    "Community Hall": <Home size={16} />,
};

export default function PropertyDetailPage() {
    const { id } = useParams();
    const [property, setProperty] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [activeTab, setActiveTab] = useState("OVERVIEW");
    const [currentImg, setCurrentImg] = useState(0);

    const fetchProperty = useCallback(async () => {
        setLoading(true);
        setError("");
        try {
            const data = await api(`/properties/${id}`);
            setProperty(data);
        } catch (err: any) {
            console.error("Error fetching property:", err);
            setError(err.message || "Failed to load property details.");
        } finally {
            setLoading(false);
        }
    }, [id]);

    useEffect(() => {
        if (id) fetchProperty();
    }, [fetchProperty, id]);

    if (loading) {
        return (
            <div className="min-h-screen flex justify-center items-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#1e3a5f]"></div>
            </div>
        );
    }

    if (error || !property) {
        return (
            <div className="min-h-screen flex flex-col justify-center items-center gap-4">
                <p className="text-red-500 font-bold">{error || "Property not found."}</p>
                <button
                    onClick={() => window.location.reload()}
                    className="bg-[#1e3a5f] text-white px-6 py-2 rounded shadow-md"
                >
                    Retry
                </button>
            </div>
        );
    }

    // Data Extraction Helpers
    const photos = property.media?.photos?.length ? property.media.photos : [
        "https://images.unsplash.com/photo-1542362567-b07e54358753?w=1200&q=80"
    ];
    const title = property.residential?.propertyTitle || property.location?.projectName || property.title || "Property Detail";
    const price = property.pricing?.startingPrice || property.pricing?.expectedPrice || 0;
    const bhk = property.residential?.bhkType || "N/A";
    const area = property.residential?.carpetArea || property.commercial?.carpetArea || "N/A";
    const amenitiesList = property.residential?.amenities || property.commercial?.amenities || [];
    const floorPlans = property.media?.floorPlans || [];

    const prevImg = () =>
        setCurrentImg((p) => (p - 1 + photos.length) % photos.length);
    const nextImg = () =>
        setCurrentImg((p) => (p + 1) % photos.length);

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
                        { label: title },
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
                                src={photos[currentImg]}
                                alt={title}
                                className="w-full h-full object-cover transition-transform duration-500"
                            />
                            {/* Arrows - Floating Box style (Always Visible) */}
                            {photos.length > 1 && (
                                <div className="absolute bottom-4 left-4 bg-white/95 p-1.5 rounded-lg flex items-center gap-1 shadow-md z-30 pointer-events-auto">
                                    <button onClick={prevImg} className="hover:bg-gray-100 text-gray-800 p-1.5 rounded transition-colors active:scale-95">
                                        <ChevronLeft size={16} />
                                    </button>
                                    <div className="w-[1px] h-4 bg-gray-200 mx-0.5" />
                                    <button onClick={nextImg} className="hover:bg-gray-100 text-gray-800 p-1.5 rounded transition-colors active:scale-95">
                                        <ChevronRight size={16} />
                                    </button>
                                    <button className="ml-1 text-gray-600 px-2 py-1 text-[11px] font-bold">
                                        {currentImg + 1} / {photos.length}
                                    </button>
                                </div>
                            )}
                        </div>

                        {/* Quick Info */}
                        <div className="w-1/3 flex flex-col pt-2">
                            <div className="flex gap-1.5 flex-wrap mb-4">
                                {property.status === "PUBLISHED" && (
                                    <span className="bg-[#1e3a5f] text-white text-[10px] font-bold px-3 py-1 rounded tracking-wider">PUBLISHED</span>
                                )}
                                <span className="bg-white text-gray-600 border border-gray-200 text-[10px] font-bold px-3 py-1 rounded">RERA Approved</span>
                                <span className="bg-[#E87722] text-white text-[10px] font-bold px-3 py-1 rounded uppercase tracking-wider">{property.listingType}</span>
                            </div>

                            <div className="mb-4">
                                <div className="text-xl font-bold text-gray-900 leading-tight">
                                    Starting ₹{price.toLocaleString()}
                                </div>
                                <div className="text-sm text-gray-600 mt-3 space-y-2">
                                    <div className="flex items-center gap-2">
                                        <Layout size={14} />
                                        <span>{bhk} Available</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <div className="w-3.5 h-3.5 border border-current rounded-[2px]" />
                                        <span>{area} sq.ft. Area</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Trophy size={14} />
                                        <span>{amenitiesList.length}+ Amenities</span>
                                    </div>
                                </div>
                            </div>

                            <button className="mt-auto w-full bg-[#3b5998] hover:bg-[#2d4373] text-white text-[12px] font-bold py-3.5 rounded tracking-widest transition-all shadow-[0_4px_12px_rgba(59,89,152,0.3)]">
                                CONTACT BUILDER
                            </button>
                        </div>
                    </div>

                    {/* Tabs Row */}
                    <div className="bg-white rounded shadow-sm border border-gray-100 overflow-hidden">
                        <div className="flex border-b border-gray-100 bg-gray-50/50">
                            {TABS.map((tab) => (
                                <button
                                    key={tab}
                                    onClick={() => setActiveTab(tab)}
                                    className={`relative px-8 py-4 text-[11px] font-bold tracking-widest transition-all uppercase ${activeTab === tab ? "text-[#1e3a5f] bg-white" : "text-gray-400 hover:text-gray-600"
                                        }`}
                                >
                                    {tab}
                                    {activeTab === tab && (
                                        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#1e3a5f]" />
                                    )}
                                </button>
                            ))}
                        </div>

                        <div className="p-8">
                            {activeTab === "OVERVIEW" && (
                                <div className="flex flex-col gap-8">
                                    <p className="text-sm text-gray-600 leading-relaxed font-medium">
                                        Located in {property.location?.city}, this {property.listingType.toLowerCase()} property offers a premium {property.residential?.propertyType || property.commercial?.propertyCategory || "listing"} with modern architecture and high-quality finishes. The project, named "{property.location?.projectName || "Elite Residency"}", is strategically situated in {property.location?.locality} with excellent connectivity.
                                    </p>

                                    {/* Stats Grid */}
                                    <div className="grid grid-cols-4 border border-gray-100 rounded overflow-hidden shadow-sm">
                                        <div className="flex flex-col items-center justify-center py-5 px-2 border-r border-gray-100 bg-[#1e3a5f] text-white">
                                            <div className="font-bold text-sm tracking-tight">{bhk}</div>
                                            <div className="text-[11px] mt-1 text-white/70 uppercase tracking-wider">Available</div>
                                        </div>
                                        <div className="flex flex-col items-center justify-center py-5 px-2 border-r border-gray-100 bg-white text-gray-800">
                                            <div className="font-bold text-sm tracking-tight">{area} sq.ft.</div>
                                            <div className="text-[11px] mt-1 text-gray-500 uppercase tracking-wider">Area</div>
                                        </div>
                                        <div className="flex flex-col items-center justify-center py-5 px-1 border-r border-gray-100 bg-white text-gray-800">
                                            <div className="font-bold text-sm tracking-tight">{property.residential?.possessionStatus || "READY"}</div>
                                            <div className="text-[11px] mt-1 text-gray-500 uppercase tracking-wider">Status</div>
                                        </div>
                                        <div className="flex flex-col items-center justify-center py-5 px-2 bg-white text-gray-800">
                                            <div className="font-bold text-sm tracking-tight">{amenitiesList.length}</div>
                                            <div className="text-[11px] mt-1 text-gray-500 uppercase tracking-wider">Amenities</div>
                                        </div>
                                    </div>

                                    {/* Property Details */}
                                    <div>
                                        <h3 className="text-[12px] font-bold text-gray-800 uppercase tracking-widest mb-4 flex items-center gap-2">
                                            <div className="w-1 h-4 bg-[#1e3a5f] rounded-full" />
                                            PROPERTY DETAILS
                                        </h3>
                                        <div className="border border-gray-100 rounded overflow-hidden shadow-sm">
                                            <table className="w-full text-[12px] border-collapse">
                                                <tbody>
                                                    <tr className="border-b border-gray-100">
                                                        <td className="py-3 px-4 bg-[#f8fafc] text-gray-500 w-[20%] border-r border-gray-100 font-bold uppercase tracking-tighter">Property Type</td>
                                                        <td className="py-3 px-4 text-gray-800 font-bold w-[30%] border-r border-gray-100">{property.residential?.propertyType || property.commercial?.propertyCategory || "N/A"}</td>
                                                        <td className="py-3 px-4 bg-[#f8fafc] text-gray-500 w-[20%] border-r border-gray-100 font-bold uppercase tracking-tighter">Listing Type</td>
                                                        <td className="py-3 px-4 text-gray-800 font-bold w-[30%]">{property.listingType}</td>
                                                    </tr>
                                                    <tr className="border-b border-gray-100">
                                                        <td className="py-3 px-4 bg-[#f8fafc] text-gray-500 w-[20%] border-r border-gray-100 font-bold uppercase tracking-tighter">BHK / Config</td>
                                                        <td className="py-3 px-4 text-gray-800 font-bold w-[30%] border-r border-gray-100">{bhk}</td>
                                                        <td className="py-3 px-4 bg-[#f8fafc] text-gray-500 w-[20%] border-r border-gray-100 font-bold uppercase tracking-tighter">Area</td>
                                                        <td className="py-3 px-4 text-gray-800 font-bold w-[30%]">{area} sq.ft.</td>
                                                    </tr>
                                                    <tr className="border-b border-gray-100">
                                                        <td className="py-3 px-4 bg-[#f8fafc] text-gray-500 w-[20%] border-r border-gray-100 font-bold uppercase tracking-tighter">City</td>
                                                        <td className="py-3 px-4 text-gray-800 font-bold w-[30%] border-r border-gray-100">{property.location?.city}</td>
                                                        <td className="py-3 px-4 bg-[#f8fafc] text-gray-500 w-[20%] border-r border-gray-100 font-bold uppercase tracking-tighter">Locality</td>
                                                        <td className="py-3 px-4 text-gray-800 font-bold w-[30%]">{property.location?.locality}</td>
                                                    </tr>
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>

                                    <p className="text-[10px] text-gray-400 font-medium italic">
                                        Disclaimer: Rates and availability are subject to change without notice. Please contact the builder/seller directly for the latest information.
                                    </p>
                                </div>
                            )}

                            {activeTab === "AMENITIES" && (
                                <div className="grid grid-cols-4 gap-6">
                                    {amenitiesList.length > 0 ? amenitiesList.map((item: string, i: number) => (
                                        <div key={i} className="flex flex-col items-center gap-3 p-4 bg-gray-50 rounded-lg border border-gray-100 hover:border-[#1e3a5f] transition-all group">
                                            <div className="p-3 bg-white rounded-full text-[#1e3a5f] shadow-sm group-hover:bg-[#1e3a5f] group-hover:text-white transition-colors">
                                                {amenityIcons[item] || <Home size={20} />}
                                            </div>
                                            <span className="text-[11px] font-bold text-gray-700 tracking-tight text-center">
                                                {item}
                                            </span>
                                        </div>
                                    )) : (
                                        <div className="col-span-4 text-center py-10 text-gray-400 italic text-sm">No specific amenities listed.</div>
                                    )}
                                </div>
                            )}

                            {activeTab === "FLOOR PLANS" && (
                                <div className="grid grid-cols-2 gap-6">
                                    {floorPlans.length > 0 ? floorPlans.map((img: string, i: number) => (
                                        <div key={i} className="border border-gray-200 rounded overflow-hidden hover:shadow-lg transition-shadow bg-gray-50">
                                            <img src={img} alt={`Floor Plan ${i + 1}`} className="w-full h-auto object-contain bg-white" />
                                            <div className="p-3 text-[11px] font-bold text-gray-600 text-center uppercase tracking-widest bg-white border-t border-gray-100">
                                                Floor Plan {i + 1}
                                            </div>
                                        </div>
                                    )) : (
                                        <div className="col-span-2 text-center py-10 text-gray-400 italic text-sm">Floor plans are not available for this property.</div>
                                    )}
                                </div>
                            )}

                            {activeTab === "ABOUT BUILDER" && (
                                <div className="flex flex-col gap-6">
                                    <div className="flex items-center gap-5 p-6 bg-[#f8fafc] rounded-lg border border-gray-100">
                                        <div className="w-16 h-16 bg-[#1e3a5f] rounded-full flex items-center justify-center text-white">
                                            <User size={30} />
                                        </div>
                                        <div>
                                            <h4 className="text-sm font-bold text-[#1e3a5f] uppercase tracking-wider">
                                                {property.residential?.builderName || "Elite Builders Group"}
                                            </h4>
                                            <p className="text-[11px] text-gray-500 mt-1 uppercase font-bold tracking-tighter">Listed by {property.userId?.name || "Admin"}</p>
                                        </div>
                                    </div>
                                    <p className="text-sm text-gray-600 leading-relaxed font-medium">
                                        Our commitment to excellence and innovation has made us a leading name in the real estate industry. We strive to provide prime living spaces that combine luxury, comfort, and sustainability. For more details about our other projects or specific documentation for "{title}", please contact us using the inquiry form.
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* ── RIGHT COLUMN (Sidebar) ── */}
                <div className="col-span-4 flex flex-col gap-6">

                    {/* Contact Form */}
                    <div className="bg-white rounded shadow-sm border border-gray-100 p-6 flex flex-col sticky top-24">
                        <h3 className="text-center text-[12px] font-bold text-gray-800 uppercase tracking-[2px] mb-6">
                            CONTACT BUILDER
                        </h3>

                        <form onSubmit={async (e) => {
                            e.preventDefault();
                            const formData = new FormData(e.currentTarget);
                            const data = {
                                propertyId: id,
                                buyerName: formData.get("buyerName"),
                                buyerMobile: formData.get("buyerMobile"),
                                message: formData.get("message"),
                            };

                            try {
                                const response = await api("/leads", {
                                    method: "POST",
                                    body: JSON.stringify(data),
                                });
                                toast.success(response.message || "Your inquiry has been sent to the property owner.");
                                (e.target as HTMLFormElement).reset();
                            } catch (err: any) {
                                toast.error(err.message || "Failed to send inquiry.");
                            }
                        }} className="space-y-4 mb-6">
                            <input
                                type="text"
                                name="buyerName"
                                required
                                placeholder="Your Name"
                                className="w-full h-11 border border-gray-200 rounded px-4 text-xs font-medium outline-none focus:border-[#1e3a5f] transition-colors placeholder:text-gray-400"
                            />
                            <input
                                type="tel"
                                name="buyerMobile"
                                required
                                placeholder="Your Mobile"
                                className="w-full h-11 border border-gray-200 rounded px-4 text-xs font-medium outline-none focus:border-[#1e3a5f] transition-colors placeholder:text-gray-400"
                            />
                            <textarea
                                name="message"
                                placeholder="Your Message"
                                rows={4}
                                className="w-full border border-gray-200 rounded p-4 text-xs font-medium outline-none focus:border-[#1e3a5f] transition-colors placeholder:text-gray-400 resize-none"
                                defaultValue={`Hi, I am interested in "${title}". Please provide more information.`}
                            />
                            <button type="submit" className="w-full bg-[#1e3a5f] hover:bg-[#16304f] text-white text-[11px] font-bold py-3.5 rounded tracking-widest transition-all shadow-md">
                                SEND INQUIRY
                            </button>
                        </form>

                        <div className="flex items-center gap-4 bg-[#f8fafc] p-4 rounded border border-gray-100 group cursor-pointer hover:border-[#1e3a5f] transition-colors">
                            <div className="w-12 h-12 bg-[#243b6e] rounded-full flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform">
                                <Phone size={20} fill="white" />
                            </div>
                            <div className="flex flex-col text-left">
                                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">WHATSAPP US</span>
                                <span className="text-sm font-bold text-[#1e3a5f]">+91 98765 43210</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-6xl mx-auto px-6 py-8">
                <h2 className="text-[13px] font-bold text-gray-800 uppercase tracking-widest mb-6 px-2 border-l-4 border-[#1e3a5f] pl-4">Properties you may like</h2>
                <PropertyGrid properties={mockAllProperties} />
            </div>
        </div>
    );
}
