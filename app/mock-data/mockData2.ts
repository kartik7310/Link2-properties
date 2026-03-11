// ============================================================
// MOCK DATA — Replace with API calls when backend is ready
// ============================================================

export const cities = [
    "Mumbai",
    "Delhi",
    "Bangalore",
    "Chennai",
    "Kolkata",
    "Ahmedabad",
    "Jaipur",
    "Goa",
];

export const propertyTypes = [
    "Apartment", "Villa", "Plot", "Commercial", "Office Space", "Shop",
];

export const budgets = [
    "Under ₹50 Lakhs",
    "₹50L - ₹1 Cr",
    "₹1 Cr - ₹2 Cr",
    "₹2 Cr - ₹5 Cr",
    "Above ₹5 Cr",
];

export const featuredProjects = [
    {
        id: 1,
        name: "Project 1",
        image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=600&q=80",
    },
    {
        id: 2,
        name: "Project 2",
        image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&q=80",
    },
    {
        id: 3,
        name: "Project 3",
        image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&q=80",
    },
];

export const builders = [
    {
        id: 1,
        name: "Builder Logo",
        logo: null,
        info: "Builder info",
        avatar: null,
    },
];

// ============================================================
// ALL PROPERTIES — used on /properties listing page
// 9 cards per page (3x3 grid)
// ============================================================
export const allProperties = [
    {
        id: 1,
        title: "Property Listing Title",
        bhk: "2 – 4 BHK",
        area: "1,000 - 2,000 sq.ft.",
        amenities: "50+ Amenities",
        price: "Price Lakh",
        image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=600&q=80",
    },
    {
        id: 2,
        title: "Property Listing Title",
        bhk: "2 – 4 BHK",
        area: "1,000 - 2,000 sq.ft.",
        amenities: "50+ Amenities",
        price: "Price Lakh",
        image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&q=80",
    },
    {
        id: 3,
        title: "Property Listing Title",
        bhk: "2 – 4 BHK",
        area: "1,000 - 2,000 sq.ft.",
        amenities: "50+ Amenities",
        price: "Price Lakh",
        image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&q=80",
    },
    {
        id: 4,
        title: "Property Listing Title",
        bhk: "2 – 4 BHK",
        area: "1,000 - 2,000 sq.ft.",
        amenities: "50+ Amenities",
        price: "Price Lakh",
        image: "https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=600&q=80",
    },
    {
        id: 5,
        title: "Property Listing Title",
        bhk: "2 – 4 BHK",
        area: "1,000 - 2,000 sq.ft.",
        amenities: "50+ Amenities",
        price: "Price Lakh",
        image: "https://images.unsplash.com/photo-1567496898669-ee935f5f647a?w=600&q=80",
    },
    {
        id: 6,
        title: "Property Listing Title",
        bhk: "2 – 4 BHK",
        area: "1,000 - 2,000 sq.ft.",
        amenities: "50+ Amenities",
        price: "Price Lakh",
        image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&q=80",
    },
    {
        id: 7,
        title: "Property Listing Title",
        bhk: "2 – 4 BHK",
        area: "1,000 - 2,000 sq.ft.",
        amenities: "50+ Amenities",
        price: "Price Lakh",
        image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=600&q=80",
    },
    {
        id: 8,
        title: "Property Listing Title",
        bhk: "2 – 4 BHK",
        area: "1,000 - 2,000 sq.ft.",
        amenities: "50+ Amenities",
        price: "Price Lakh",
        image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80",
    },
    {
        id: 9,
        title: "Property Listing Title",
        bhk: "2 – 4 BHK",
        area: "1,000 - 2,000 sq.ft.",
        amenities: "50+ Amenities",
        price: "Price Lakh",
        image: "https://images.unsplash.com/photo-1605146769289-440113cc3d00?w=600&q=80",
    },
];

export const TOTAL_PAGES = 4;

// ============================================================
// PROPERTY DETAIL — used on /properties/[id] page
// ============================================================
export const propertyDetail = {
    id: 1,
    title: "Property Listing Title",
    badge: "NEW",
    reraApproved: true,
    price: "Price Lakh",
    bhk: "2 – 4 BHK",
    area: "1,000 - 2,000 sq.ft.",
    amenitiesCount: "50+ Amenities",
    images: [
        "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=900&q=80",
        "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=900&q=80",
        "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=900&q=80",
    ],
    overview: "Lorem ipsum dolor sit amet, consectetur adipiscing elit... sed diam nonummy vivnh bempus nenmata see aptatenendum culismed compor alichum cultaemeopat maoeormit.",
    propertyDetails: {
        propertyType: "XYZ Type",
        bhkOptions: "2, 3, 4 BHK",
        startingPrice: "₹Price Lakh",
        status: "Ready to Move ✓",
        areaRange: "1,000 - 2,000 sq.ft.",
        locationCity: "City Name",
        numberOfTowers: "Number of towers. / tera/eter://EERA/Aproved",
    },
    disclaimer: "Disclaimer: Rates and availability are subject to change without notice. Please contact the builder directly for the latest and most accurate information.",
    amenities: [
        { label: "Swimming Pool", icon: "🏊", image: "https://images.unsplash.com/photo-1575429198097-0414ec08e8cd?w=300&q=70" },
        { label: "Gymnasium", icon: "🏋️", image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=300&q=70" },
        { label: "Clubhouse", icon: "🏛️", image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=300&q=70" },
        { label: "Kids Play Area", icon: "🛝", image: "https://images.unsplash.com/photo-1575783970733-1aaedde1db74?w=300&q=70" },
        { label: "Landscaped Gardens", icon: "🌳", image: "https://images.unsplash.com/photo-1585320806297-9794b3e4edd0?w=300&q=70" },
        { label: "Sports Facilities", icon: "🏸", image: "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=300&q=70" },
        { label: "Jogging Track", icon: "🏃", image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&q=70" },
        { label: "24/7 Security", icon: "🛡️", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&q=70" },
    ],
    whatsapp: "+91 98765 43210",
};