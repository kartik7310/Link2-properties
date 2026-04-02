"use client";

export default function PropertyListingCard({ property }: any) {
    // Determine title
    const title = property.residential?.propertyTitle || 
                  property.location?.projectName || 
                  property.title || 
                  "Property Listing";

    // Determine price
    const price = property.pricing?.expectedPrice || 
                  property.pricing?.startingPrice || 
                  "Contact for Price";

    // Determine BHK and Area
    const bhk = property.residential?.bhkType || "";
    const area = property.residential?.carpetArea || property.commercial?.carpetArea;
    const areaText = area ? `${area} sq.ft.` : "";

    // Image fallback
    const imageUrl = property.media?.photos?.[0] || 
                     property.image || 
                     "/images/building.png";

    // Amenities fallback
    const amenities = property.residential?.amenities?.length 
                      ? `${property.residential.amenities.length}+ Amenities` 
                      : (property.amenities || "");

    return (
        <div className="bg-white rounded-md overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-gray-100 h-full flex flex-col">

            {/* Property Image */}
            <div className="overflow-hidden bg-gray-100 flex-shrink-0">
                <img
                    src={imageUrl}
                    alt={title}
                    className="w-full object-cover hover:scale-105 transition-transform duration-300"
                    style={{ height: "180px" }}
                />
            </div>

            {/* Card Body */}
            <div className="p-4 flex flex-col flex-grow">

                {/* Title */}
                <h3 className="font-bold text-gray-900 text-base mb-2 line-clamp-1">
                    {title}
                </h3>

                {/* BHK | Area row */}
                <div className="flex items-center gap-2 text-gray-600 text-sm mb-1">
                    {bhk && <span>{bhk}</span>}
                    {bhk && areaText && <span className="text-gray-300">|</span>}
                    {areaText && <span>{areaText}</span>}
                </div>

                {/* Amenities */}
                <p className="text-gray-600 text-sm font-semibold mb-3">
                    {amenities}
                </p>

                {/* Push content to bottom */}
                <div className="mt-auto">
                    {/* Divider */}
                    <div className="border-t border-gray-100 mb-3" />

                    {/* Price + CTA row */}
                    <div className="flex items-center justify-between gap-2">
                        <p className="text-gray-700 text-sm">
                            {typeof price === 'number' ? `₹${price.toLocaleString()}` : price}
                        </p>
                        <button
                            className="text-white text-xs font-bold px-4 py-2 rounded transition-opacity hover:opacity-90 whitespace-nowrap cursor-pointer flex-shrink-0"
                            style={{ backgroundColor: "#1a3c6e" }}
                            onClick={(e) => {
                                e.preventDefault(); // Prevent Link click if button is clicked
                                console.log("View details:", property._id);
                            }}
                        >
                            VIEW DETAILS
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}