"use client";
import { useState } from "react";
import { Search } from "lucide-react";
import { cities, propertyTypes, budgets } from "../../mock-data/mockData2";

export default function SearchProperty() {
  const [location, setLocation] = useState("");
  const [propertyType, setPropertyType] = useState("");
  const [budget, setBudget] = useState("");

  return (
    <section className="w-full px-8 md:px-14 py-12 md:py-16 bg-white">
      <div
        className="relative w-full rounded-2xl md:rounded-3xl overflow-hidden p-6 md:p-10"
        style={{ backgroundColor: "#6B6BF5" }}
      >
        {/* Background building image */}
        <div
          className="absolute inset-0 bg-cover bg-right opacity-30"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1772475385289-17fbb414ed74?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDN8TThqVmJMYlRSd3N8fGVufDB8fHx8fA%3D%3D')",
          }}
        />

        {/* Content */}
        <div className="relative z-10">
          {/* Title */}
          <h2 className="text-white text-2xl font-bold text-center mb-8">
            Search Your Property
          </h2>

          {/* Search bar */}
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 md:p-6">
            <div className="flex flex-col lg:flex-row lg:items-end gap-3 md:gap-4">

              {/* Location */}
              <div className="w-full lg:flex-1">
                <label className="text-white/80 text-sm font-medium mb-1.5 block">
                  Location
                </label>
                <div className="relative">
                  <select
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full bg-white text-gray-700 text-sm font-medium px-4 py-3 rounded-xl appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-purple-300"
                  >
                    <option value="">Select City</option>
                    {cities.map((city) => (
                      <option key={city} value={city}>{city}</option>
                    ))}
                  </select>
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none text-[10px]">▼</span>
                </div>
              </div>

              {/* Property Type */}
              <div className="w-full lg:flex-1">
                <label className="text-white/80 text-sm font-medium mb-1.5 block">
                  Property Type
                </label>
                <div className="relative">
                  <select
                    value={propertyType}
                    onChange={(e) => setPropertyType(e.target.value)}
                    className="w-full bg-white text-gray-700 text-sm font-medium px-4 py-3 rounded-xl appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-purple-300"
                  >
                    <option value="">Select Type</option>
                    {propertyTypes.map((type) => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none text-[10px]">▼</span>
                </div>
              </div>

              {/* Budget */}
              <div className="w-full lg:flex-1">
                <label className="text-white/80 text-sm font-medium mb-1.5 block">
                  Price
                </label>
                <div className="relative">
                  <select
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="w-full bg-white text-gray-700 text-sm font-medium px-4 py-3 rounded-xl appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-purple-300"
                  >
                    <option value="">Select Budget</option>
                    {budgets.map((b) => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none text-[10px]">▼</span>
                </div>
              </div>

              {/* Search Button */}
              <button className="flex items-center justify-center gap-2 bg-gray-900 hover:bg-gray-800 text-white font-semibold px-7 py-3 rounded-xl transition-colors whitespace-nowrap w-full lg:w-auto mt-2 lg:mt-0">
                <Search size={18} />
                Search
              </button>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}