import Link from "next/link";
import PropertyListingCard from "./PropertyListingCard";

// ============================================================
// PROPERTY GRID
// Renders 9 cards in a 3-column grid (matches image)
// Pass `properties` array as prop
// ============================================================

export default function PropertyGrid({ properties }: any) {
    if (!properties || properties.length === 0) {
        return (
            <div className="text-center py-16 text-gray-500">
                No properties found. Try adjusting your filters.
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {properties.map((property: any) => (
                <Link key={property._id} href={`/properties/${property._id}`}>
                    <PropertyListingCard property={property} />
                </Link>
            ))}
        </div>
    );
}