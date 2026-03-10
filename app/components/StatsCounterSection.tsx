"use client";
import { motion } from "framer-motion";
import { Hammer, Sofa, Building2, MapPin } from "lucide-react";

const statCards = [
  { id: 1, icon: Hammer, value: "260+", label: "Total Construction" },
  { id: 2, icon: Sofa, value: "110+", label: "Apartio Rooms" },
  { id: 3, icon: Building2, value: "190+", label: "Apartments Sold" },
  { id: 4, icon: MapPin, value: "560+", label: "Total Area Sq" },
];

export default function StatsCounterSection() {
  return (
    <section className="py-16 md:py-24 bg-white px-3 md:px-20 -mt-20">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 place-items-center">
        {statCards.map((card) => {
          const IconComponent = card.icon;

          return (
            <motion.div
              key={card.id}
              className="w-44 h-44 sm:w-52 sm:h-52 lg:w-64 lg:h-64
              flex flex-col items-center justify-center
              rounded-full bg-white border border-gray-100
              hover:bg-blue-500
              cursor-pointer transition-colors duration-300"
            >
              {/* Icon */}
              <div className="p-3 rounded-full mb-4 bg-blue-50">
                <IconComponent className="text-blue-500" size={30} />
              </div>

              {/* Value */}
              <h3 className="text-3xl sm:text-4xl font-black text-gray-900">
                {card.value}
              </h3>

              {/* Label */}
              <p className="text-[11px] font-bold tracking-[0.1em] uppercase mt-2 text-gray-500 text-center">
                {card.label}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}