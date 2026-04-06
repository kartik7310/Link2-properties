
export type BadgeType = "live" | "draft" | "list" | null;

export interface Project {
    _id: string;
    media?: {
        photos?: string[];
    };
    title: string;
    location?: {
        city?: string;
    };
    pricing?: {
        startingPrice?: number;
        expectedPrice?: number;
    };
    leadsCount?: number;
    status: "DRAFT" | "LIVE" | "SOLD" | "PUBLISHED";
    createdAt: string;
}

// TODO: Replace with API call
// e.g. const projects = await fetch('/api/projects').then(r => r.json())
export const MOCK_PROJECTS: Project[] = [
    {
        _id: "1",
        media: { photos: ["https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400&q=80"] },
        title: "Sunrise Residency",
        location: { city: "Bangalore" },
        pricing: { startingPrice: 7500000 },
        leadsCount: 12,
        status: "DRAFT",
        createdAt: "2024-01-01T00:00:00.000Z"
    },
    {
        _id: "2",
        media: { photos: ["https://images.unsplash.com/photo-1486325212027-8081e485255e?w=400&q=80"] },
        title: "Prestige Tower",
        location: { city: "Bangalore" },
        pricing: { expectedPrice: 12000000 },
        leadsCount: 18,
        status: "LIVE",
        createdAt: "2024-01-02T00:00:00.000Z"
    },
    {
        _id: "3",
        media: { photos: ["https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&q=80"] },
        title: "Las Colinas Villas",
        location: { city: "Thane" },
        pricing: { startingPrice: 25000000 },
        leadsCount: 14,
        status: "LIVE",
        createdAt: "2024-01-03T00:00:00.000Z"
    }
];