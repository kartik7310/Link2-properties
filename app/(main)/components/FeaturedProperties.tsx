"use client";
import { useState } from "react";
import { Heart, Bed, Bath, Maximize, ChevronUp, ChevronDown } from "lucide-react";
import { allProperties } from "../../mock-data/mockData2";

export default function FeaturedProperties() {
    const [startIndex, setStartIndex] = useState(0);
    const visibleCount = 4;

    const goUp = () => setStartIndex((i) => Math.max(0, i - 1));
    const goDown = () => setStartIndex((i) => Math.min(allProperties.length - visibleCount, i + 1));

    const visibleProperties = allProperties.slice(startIndex, startIndex + visibleCount);

    return (
        <section className="relative w-full bg-[#0f1535] py-16 overflow-hidden">
            <div
                className="absolute inset-0 bg-cover bg-center opacity-10"
                style={{
                    backgroundImage: "url('https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&q=80')",
                }}
            />

            {/* Marquee text */}
            <div className="overflow-hidden mb-10">
                <div className="flex whitespace-nowrap animate-marquee">
                    {[...Array(6)].map((_, i) => (
                        <span key={i} className="text-white text-2xl md:text-5xl font-black tracking-tight mx-4 opacity-90">
                            Featured Properties <span className="text-purple-500 mx-2">★</span>
                        </span>
                    ))}
                </div>
            </div>

            {/* Cards + Arrows */}
            <div className="relative px-6 md:px-16">
                <div className="flex flex-col lg:flex-row gap-6">
                    {visibleProperties.map((property, i) => (
                        <div
                            key={property.id}
                            className="flex-1 bg-[#1a2340] rounded-2xl overflow-hidden group hover:scale-[1.02] transition-transform duration-300"
                        >
                            {/* Top — number + heart */}
                            <div className="flex items-center justify-between px-5 pt-5 pb-3">
                                <span className="text-4xl font-black text-white/20">
                                    {String(startIndex + i + 1).padStart(2, "0")}
                                </span>
                                <button className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-colors">
                                    <Heart size={16} />
                                </button>
                            </div>

                            {/* Property name + address */}
                            <div className="px-5 mb-3">
                                <h3 className="text-white font-bold text-lg">{property.title}</h3>
                                <p className="text-white/40 text-sm">2821 Lake Sevilla, Palm Harbor, TX</p>
                            </div>

                            {/* Image */}
                            <div className="relative mx-5 rounded-xl overflow-hidden h-44">
                                <img
                                    src={property.image}
                                    alt={property.title}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                                <span className="absolute bottom-3 left-3 bg-purple-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                                    POPULAR
                                </span>
                            </div>

                            {/* Price + details */}
                            <div className="px-5 py-4">
                                <p className="text-purple-400 font-black text-xl mb-3">
                                    {property.price}<span className="text-white/40 text-sm font-normal">/Month</span>
                                </p>
                                <div className="flex items-center gap-4 text-white/50 text-xs">
                                    <span className="flex items-center gap-1">
                                        <Bed size={13} /> 3 Beds
                                    </span>
                                    <span className="flex items-center gap-1">
                                        <Bath size={13} /> 2 Bathrooms
                                    </span>
                                    <span className="flex items-center gap-1">
                                        <Maximize size={13} /> {property.area}
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Up/Down arrows */}
                <div className="absolute -right-2 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-3">
                    <button
                        onClick={goUp}
                        disabled={startIndex === 0}
                        className="w-11 h-11 rounded-full bg-purple-600 hover:bg-purple-700 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center text-white transition-colors"
                    >
                        <ChevronUp size={20} />
                    </button>
                    <button
                        onClick={goDown}
                        disabled={startIndex >= allProperties.length - visibleCount}
                        className="w-11 h-11 rounded-full bg-purple-600 hover:bg-purple-700 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center text-white transition-colors"
                    >
                        <ChevronDown size={20} />
                    </button>
                </div>
            </div>

        </section>
    );
}