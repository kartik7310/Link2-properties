
export type BadgeType = "live" | "draft" | "list" | null;

export interface Project {
    id: number;
    image: string;
    title: string;
    location: string;
    price: string;
    leads: number | null;
    leadChecked?: boolean;
    badge: string | null;
    badgeType: BadgeType;
    status: "live" | "draft";
}

// TODO: Replace with API call
// e.g. const projects = await fetch('/api/projects').then(r => r.json())
export const MOCK_PROJECTS: Project[] = [
    {
        id: 1,
        image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400&q=80",
        title: "Surrise Residency",
        location: "Whitefield, Bangalore",
        price: "₹ 75,00,000",
        leads: null,
        badge: null,
        badgeType: null,
        status: "draft",
    },
    {
        id: 2,
        image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=400&q=80",
        title: "Prestige Tower",
        location: "HSR Layout, Bangalore",
        price: "₹1.1.2 Cr",
        leads: 18,
        leadChecked: true,
        badge: "LIVE",
        badgeType: "live",
        status: "live",
    },
    {
        id: 3,
        image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&q=80",
        title: "Las Colinas Villas",
        location: "Thane",
        price: "Starting ₹ 2.5 Cr",
        leads: 14,
        leadChecked: false,
        badge: null,
        badgeType: null,
        status: "live",
    },
    {
        id: 4,
        image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&q=80",
        title: "Las Colinas Villas",
        location: "Thane",
        price: "Starting ₹ 2.5 Cr",
        leads: 16,
        leadChecked: false,
        badge: "LIVE",
        badgeType: "live",
        status: "live",
    },
    {
        id: 5,
        image: "https://images.unsplash.com/photo-1517581177682-a085bb7ffb15?w=400&q=80",
        title: "Harmony Heights",
        location: "Andheri West, Mumbai",
        price: "Starting ₹ 1.1.5 Cr",
        leads: 14,
        leadChecked: false,
        badge: null,
        badgeType: null,
        status: "draft",
    },
    {
        id: 6,
        image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=400&q=80",
        title: "Oceanville Apartments",
        location: "Malibu, Chennai",
        price: "₹ 85,00,000",
        leads: 21,
        leadChecked: false,
        badge: "LIVE",
        badgeType: "live",
        status: "live",
    },
    {
        id: 7,
        image: "https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=400&q=80",
        title: "Greenviler Sane",
        location: "Malibu, Bangalore",
        price: "Start ₹65,00,000",
        leads: 21,
        leadChecked: false,
        badge: null,
        badgeType: null,
        status: "draft",
    },
    {
        id: 8,
        image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=400&q=80",
        title: "Greenfield Estate",
        location: "Nagawara, Bangalore",
        price: "₹65,00,000",
        leads: 10,
        leadChecked: false,
        badge: "LIST",
        badgeType: "list",
        status: "live",
    },
];