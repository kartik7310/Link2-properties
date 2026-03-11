"use client";
import { useState, useMemo } from "react";
import { Heart, BedDouble, Bath, Square } from "lucide-react";
import { allProperties } from "../../mock-data/mockData2";
import Link from "next/link";

const tabs = [
  { id: "rent", label: "Rent", icon: "🏠" },
  { id: "buy", label: "Buy", icon: "🤝" },
  { id: "sell", label: "Sell", icon: "🔔" },
];

export default function PropertiesSection() {
  const [activeTab, setActiveTab] = useState("rent");

  // Logic to show different properties per tab for variation
  const filteredProperties = useMemo(() => {
    if (activeTab === "buy") return allProperties.slice(3, 9); // Different set
    if (activeTab === "sell") return [...allProperties].reverse().slice(0, 6); // Reversed set
    return allProperties.slice(0, 6); // Default Rent set
  }, [activeTab]);

  return (
    <section className="py-24 bg-[#f8fbff] px-6 md:px-20 overflow-hidden">
      <div className="max-w-7xl mx-auto text-center">
        {/* Header */}
        <div className="mb-12">
          <span className="text-purple-600 font-bold tracking-widest uppercase text-[12px]">
            Our Properties
          </span>
          <h2 className="text-2xl md:text-4xl font-black mt-3 text-gray-900">
            We Bring Dream Homes To Reality
          </h2>
        </div>

        {/* Tabs / Filters */}
        <div className="flex justify-center gap-4 mb-12 md:mb-16 overflow-x-auto pb-4 md:pb-0 scrollbar-hide">
          <div className="bg-white p-2 rounded-full shadow-sm flex gap-2 border border-gray-100 flex-nowrap whitespace-nowrap">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-sm cursor-pointer font-bold transition-all duration-300 ${activeTab === tab.id
                  ? "bg-[#000b21] text-white shadow-lg scale-105"
                  : "text-gray-500 hover:bg-gray-50"
                  }`}
              >
                <span className="text-xs">{tab.icon}</span> {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Property Grid with Animation Key */}
        <div
          key={activeTab} // Key change hone par poora grid re-animate hoga
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-700"
        >
          {filteredProperties.map((item) => (
            <div
              key={item.id}
              className="group bg-white rounded-[32px] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100 text-left"
            >
              {/* Image Container */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 bg-purple-600 text-white text-[10px] font-bold px-3  py-1 rounded-md uppercase tracking-wider">
                  {activeTab === 'rent' ? 'For Rent' : activeTab === 'buy' ? 'For Sale' : 'New Listing'}
                </div>
                <button className="absolute top-4 right-4 bg-white/90 p-2 rounded-full cursor-pointer text-gray-400 hover:text-red-500 transition-colors shadow-md">
                  <Heart size={18} />
                </button>
              </div>

              {/* Details */}
              <div className="p-6">
                <div className="flex justify-between items-center mb-2">
                  <p className="text-purple-600 font-black text-xl">
                    {activeTab === 'rent' ? '$4,500' : '$850,000'}
                    <span className="text-gray-400 text-xs font-medium">
                      {activeTab === 'rent' ? '/Month' : ''}
                    </span>
                  </p>
                </div>
                <h3 className="text-gray-900 font-bold text-lg mb-1 group-hover:text-purple-600 transition-colors">
                  {item.title}
                </h3>
                <p className="text-gray-400 text-xs mb-6">2821 Lake Sevilla, Palm Harbor, TX</p>

                {/* Amenities Bar */}
                <div className="flex justify-between items-center pt-4 border-t border-gray-50 text-gray-500">
                  <div className="flex items-center gap-1.5 text-[12px] font-semibold">
                    <BedDouble size={16} className="text-purple-600" /> 3 Beds
                  </div>
                  <div className="flex items-center gap-1.5 text-[12px] font-semibold">
                    <Bath size={16} className="text-purple-600" /> 2 Bathrooms
                  </div>
                  <div className="flex items-center gap-1.5 text-[12px] font-semibold">
                    <Square size={14} className="text-purple-600" /> 6x7.5 m²
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer Button */}
        <div className="mt-16">
          <button className="bg-[#000b21] hover:bg-purple-700 text-white font-bold px-10 py-4 rounded-full transition-all shadow-xl active:scale-95">
            <Link href="/properties">
              Browse More Properties
            </Link>
          </button>
        </div>
      </div>
    </section>
  );
}