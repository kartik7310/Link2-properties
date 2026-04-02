"use client";

import { PlusCircle, Info, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AddPropertyPage() {
    return (
        <div className="space-y-8 animate-slideUp">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-100 pb-6">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Add New Property</h1>
                    <p className="text-gray-500 text-lg mt-1">Fill in the details below to list your property on the HUB.</p>
                </div>
            </div>

            {/* Form Placeholder */}
            <div className="bg-white rounded-[2rem] border border-gray-100 shadow-sm overflow-hidden p-8 md:p-12">
                <div className="max-w-3xl space-y-12">
                    <section className="space-y-6">
                        <div className="flex items-center gap-3 text-blue-600">
                            <Info size={24} />
                            <h2 className="text-xl font-bold text-gray-900 uppercase tracking-wider">Basic Information</h2>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-gray-700 ml-1">Property Title</label>
                                <input type="text" placeholder="e.g. Luxury 3BHK Apartment" className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-100 transition-all placeholder:text-gray-400" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-gray-700 ml-1">Price (₹)</label>
                                <input type="number" placeholder="e.g. 85,00,000" className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-100 transition-all placeholder:text-gray-400" />
                            </div>
                        </div>
                    </section>

                    <section className="space-y-6 pt-4">
                        <div className="flex items-center gap-3 text-blue-600">
                            <Upload size={24} />
                            <h2 className="text-xl font-bold text-gray-900 uppercase tracking-wider">Property Media</h2>
                        </div>
                        <div className="border-2 border-dashed border-gray-100 rounded-[2rem] p-12 text-center flex flex-col items-center gap-4 hover:border-blue-200 transition-colors cursor-pointer group">
                            <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 group-hover:scale-110 transition-transform">
                                <Upload size={32} />
                            </div>
                            <div>
                                <p className="font-semibold text-gray-900">Click or drag images here</p>
                                <p className="text-sm text-gray-500 mt-1">Upload up to 10 high-quality photos</p>
                            </div>
                        </div>
                    </section>

                    <div className="pt-8 flex justify-end gap-4">
                        <Button variant="outline" className="rounded-xl px-8 border-gray-200">Save as Draft</Button>
                        <Button className="bg-blue-600 hover:bg-blue-700 rounded-xl px-12 shadow-lg shadow-blue-100">Publish Property</Button>
                    </div>
                </div>
            </div>
        </div>
    );
}
