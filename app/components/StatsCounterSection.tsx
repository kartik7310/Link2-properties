
"use client";
import { Construction, Sofa, Building2, MapPin } from "lucide-react";

// dummy stats
const STATS = [
  { id: 1, icon: Construction, value: "260+", label: "Total Construction" },
  { id: 2, icon: Sofa, value: "110+", label: "Apartio Rooms" },
  { id: 3, icon: Building2, value: "190+", label: "Apartments Sold" },
  { id: 4, icon: MapPin, value: "560+", label: "Total Area Sq" },
];

export default function StatsCircles() {
  return (
    <section className="bg-white py-20 -mt-15">
      <div className="mx-auto max-w-6xl px-4">

        {/* Grid */}
        <div className="grid grid-cols-2 gap-4 justify-items-center lg:flex lg:justify-center">

          {STATS.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.id}
                className={`relative flex items-center justify-center z-0 hover:z-20 ${index !== 0 ? "lg:-ml-20" : ""
                  }`}
              >
                {/* Circle */}
                <div className="group relative h-[150px] w-[150px] sm:h-[180px] sm:w-[180px] md:h-[200px] md:w-[200px] lg:h-[250px] lg:w-[250px] overflow-hidden rounded-full border border-slate-200 bg-white flex flex-col items-center justify-center text-center transition duration-300 hover:bg-sky-200">

                  {/* Background Image */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-25 transition duration-300"
                    style={{
                      backgroundImage:
                        "url(https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop)",
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                    }}
                  />

                  {/* Content */}
                  <div className="relative z-10 flex flex-col items-center justify-center">

                    <Icon className="h-6 w-6 sm:h-8 sm:w-8 md:h-9 md:w-9 lg:h-10 lg:w-10 text-indigo-600 group-hover:text-black transition duration-300" />

                    <h2 className="mt-3 text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-slate-900">
                      {item.value}
                    </h2>

                    <p className="mt-2 text-xs sm:text-sm md:text-base text-slate-600 px-2">
                      {item.label}
                    </p>

                  </div>

                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}