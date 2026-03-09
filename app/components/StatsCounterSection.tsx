"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Hammer, Sofa, Building2, MapPin } from "lucide-react";

const statCards = [
  { id: 1, icon: Hammer, value: "260+", label: "Total Construction" },
  { id: 2, icon: Sofa, value: "110+", label: "Apartio Rooms" },
  { id: 3, icon: Building2, value: "190+", label: "Apartments Sold" },
  { id: 4, icon: MapPin, value: "560+", label: "Total Area Sq" },
];

export default function StatsCounterSection() {
  // State to track which circle is active
  const [activeId, setActiveId] = useState(1);

  return (
    <section className="py-24 bg-white px-6 md:px-20 overflow-hidden">
      <div className="max-w-7xl mx-auto flex items-center justify-center -space-x-10 lg:-space-x-16">
        {statCards.map((card) => {
          const IconComponent = card.icon;
          const isActive = activeId === card.id;

          return (
            <motion.div
              key={card.id}
              onClick={() => setActiveId(card.id)}
              layout // Smooth layout transition
              initial={false}
              animate={{
                scale: isActive ? 1.1 : 1,
                zIndex: isActive ? 10 : 1,
              }}
              className={`relative flex flex-col items-center justify-center rounded-full cursor-pointer transition-all duration-500
                ${isActive 
                  ? "w-72 h-72 lg:w-80 lg:h-80 bg-[#f0ebff] shadow-2xl border-transparent" 
                  : "w-64 h-64 lg:w-72 lg:h-72 bg-white border border-gray-100 shadow-sm hover:border-purple-200"
                }`}
            >
              {/* Icon Container */}
              <div className={`p-3 rounded-full mb-4 transition-colors duration-300 ${isActive ? "bg-white" : "bg-purple-50"}`}>
                <IconComponent 
                  className={`transition-colors duration-300 ${isActive ? "text-purple-600" : "text-purple-400"}`} 
                  size={isActive ? 38 : 30}
                />
              </div>
              
              {/* Stats Value */}
              <motion.h3 
                className={`font-[900] leading-none transition-colors duration-300
                  ${isActive ? "text-5xl text-gray-900" : "text-4xl text-gray-400"}`}
              >
                {card.value}
              </motion.h3>
              
              {/* Label */}
              <p className={`text-[11px] font-bold tracking-[0.1em] uppercase mt-2 text-center transition-colors duration-300
                 ${isActive ? "text-purple-600" : "text-gray-400"}`}>
                {card.label}
              </p>

              {/* Background Glow for Active State */}
              {isActive && (
                <motion.div 
                  layoutId="glow"
                  className="absolute inset-0 rounded-full bg-purple-600/5 blur-xl -z-10"
                />
              )}
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}