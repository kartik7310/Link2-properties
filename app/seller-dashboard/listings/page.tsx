"use client";

import { LayoutList, Search, Filter, MoreVertical, Edit, Eye, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const mockListings = [
    {
        id: 1,
        title: "Sunset Villa",
        price: "₹1,25,00,000",
        type: "Residential",
        status: "Active",
        image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=400&q=80"
    },
    {
        id: 2,
        title: "Modern 3BHK",
        price: "₹85,00,000",
        type: "Apartment",
        status: "Draft",
        image: "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=400&q=80"
    },
    {
        id: 3,
        title: "Greenwood Estate",
        price: "₹2,50,00,000",
        type: "Villa",
        status: "Pending",
        image: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=400&q=80"
    },
];

export default function MyListingsPage() {
    return (
        <div className="space-y-8 animate-slideUp">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-100 pb-6">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 tracking-tight">My Listings</h1>
                    <p className="text-gray-500 text-lg mt-1">Manage all your active and pending property listings.</p>
                </div>
                <div className="flex items-center gap-2">
                    <div className="bg-gray-50 flex items-center px-4 py-2 rounded-xl border border-gray-100">
                        <Search size={18} className="text-gray-400" />
                        <input type="text" placeholder="Search..." className="bg-transparent border-none outline-none ml-2 text-sm w-40" />
                    </div>
                </div>
            </div>

            {/* List Table Placeholder */}
            <div className="bg-white rounded-[2rem] border border-gray-100 shadow-sm overflow-hidden">
                <div className="p-8 border-b border-gray-50 flex items-center justify-between bg-gray-50/50">
                    <h2 className="font-bold text-xl text-gray-900 leading-none">Property Inventory</h2>
                    <Button variant="ghost" className="flex items-center gap-2 text-gray-500 hover:text-blue-600 transition-colors">
                        <Filter size={18} />
                        Filter
                    </Button>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-gray-50 text-gray-400 uppercase text-[10px] font-bold tracking-widest">
                                <th className="px-8 py-6">Property</th>
                                <th className="px-8 py-6">Price</th>
                                <th className="px-8 py-6">Status</th>
                                <th className="px-8 py-6 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {mockListings.map((listing) => (
                                <tr key={listing.id} className="hover:bg-gray-50/50 transition-colors">
                                    <td className="px-8 py-6">
                                        <div className="flex items-center gap-4">
                                            <div className="w-16 h-12 rounded-xl overflow-hidden shadow-sm bg-gray-100">
                                                <img src={listing.image} alt={listing.title} className="w-full h-full object-cover" />
                                            </div>
                                            <div>
                                                <p className="font-bold text-gray-900">{listing.title}</p>
                                                <p className="text-xs text-gray-500 mt-0.5">{listing.type}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6 font-semibold text-gray-900">{listing.price}</td>
                                    <td className="px-8 py-6">
                                        <span className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider
                                            ${listing.status === 'Active' ? 'bg-green-50 text-green-600 border border-green-100' : 
                                              listing.status === 'Draft' ? 'bg-gray-50 text-gray-600 border border-gray-100' : 
                                              'bg-blue-50 text-blue-600 border border-blue-100'}
                                        `}>
                                            {listing.status}
                                        </span>
                                    </td>
                                    <td className="px-8 py-6 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"><Edit size={18} /></button>
                                            <button className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-all"><Eye size={18} /></button>
                                            <button className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"><Trash2 size={18} /></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <div className="p-6 border-t border-gray-50 text-center">
                    <p className="text-sm text-gray-400">Showing 3 of 12 properties</p>
                </div>
            </div>
        </div>
    );
}
