import Link from "next/link";
import { cities } from "../../mock-data/mockData2";

const cityImages: Record<string, string> = {
  Mumbai: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=80&q=80&auto=format&fit=crop",
  Delhi: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=80&q=80&auto=format&fit=crop",
  Bangalore: "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?w=80&q=80&auto=format&fit=crop",
  Chennai: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=80&q=80&auto=format&fit=crop",
  Kolkata: "https://images.unsplash.com/photo-1558431382-27e303142255?w=80&q=80&auto=format&fit=crop",
  Ahmedabad: "https://images.unsplash.com/photo-1568454537842-d933259bb258?w=80&q=80&auto=format&fit=crop",
  Jaipur: "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?w=80&q=80&auto=format&fit=crop",
  Goa: "https://images.unsplash.com/photo-1587922546307-776227941871?w=80&q=80&auto=format&fit=crop",
};
export default function CitiesSection() {
  return (
    <section className="px-6 md:px-16 py-16 bg-white">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-10 gap-6">
        <div>
          <h2 className="text-2xl md:text-3xl font-black text-gray-900">
            Find Properties in These Cities
          </h2>
          <p className="text-gray-400 text-sm mt-1">
            Explore top real estate destinations across India.
          </p>
        </div>
        <Link
          href="/properties"
          className="bg-purple-600 hover:bg-purple-700 text-white font-semibold px-6 py-3 rounded-full text-sm transition-colors text-center w-full sm:w-auto"
        >
          See All Properties
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cities.map((city) => (
          <Link
            key={city}
            href={`/properties?city=${city}`}
            className="flex items-center gap-3 bg-gray-50 hover:bg-purple-50 border border-gray-100 hover:border-purple-200 rounded-2xl p-4 transition-all group"
          >
            <div className="w-14 h-14 rounded-xl overflow-hidden flex-shrink-0">
              <img
                src={cityImages[city]}
                alt={city}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
            </div>
            <div>
              <p className="font-bold text-gray-800 text-sm">{city}</p>
              <p className="text-purple-500 text-xs font-medium">15 Properties</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
