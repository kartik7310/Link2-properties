"use client";

import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Building2, Home, Landmark, Castle, MapPin } from "lucide-react";
import LocationMap from "../Map";

export default function Step1BasicAndLocation({ formData, setFormData }: any) {
  const updateField = (field: string, value: any) => {
    setFormData((prev: any) => ({ ...prev, [field]: value }));
  };

  const categories = [
    { id: "Office Space", icon: Building2 },
    { id: "Co-working Office", icon: Home },
    { id: "IT Office", icon: Landmark },
    { id: "Commercial Office Floor", icon: Castle },
  ];

  return (
    <div className="space-y-10">

      {/* ================= BASIC INFORMATION ================= */}

      <div>
        <div className="border-b pb-4 mb-6">
          <h2 className="text-xl font-bold text-slate-800">Basic Information</h2>
          <p className="text-sm text-slate-500">
            Enter the primary details of your property
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">

          {/* Property Type */}

          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="font-semibold text-slate-800 mb-4">Property Type</h3>

            <div className="flex gap-3">
              {["Sell Property", "Rent / Lease"].map((type) => (
                <button
                  key={type}
                  onClick={() => updateField("propertyType", type)}
                  className={`flex-1 rounded-lg border py-3 text-sm font-medium transition
                  ${formData?.propertyType === type
                      ? "border-blue-500 bg-blue-50 text-blue-700"
                      : "border-slate-200 hover:bg-slate-50"
                    }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* I Am */}

          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="font-semibold text-slate-800 mb-4">I Am</h3>

            <div className="flex gap-3">
              {["Owner", "Broker", "Builder"].map((role) => (
                <button
                  key={role}
                  onClick={() => updateField("iAm", role)}
                  className={`flex-1 rounded-lg border py-3 text-sm font-medium transition
                  ${formData?.iAm === role
                      ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                      : "border-slate-200 hover:bg-slate-50"
                    }`}
                >
                  {role}
                </button>
              ))}
            </div>
          </div>

          {/* Property Category */}

          <div className="md:col-span-2 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="font-semibold text-slate-800 mb-4">
              Property Category
            </h3>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {categories.map((cat) => {
                const Icon = cat.icon;

                return (
                  <button
                    key={cat.id}
                    onClick={() => updateField("propertyCategory", cat.id)}
                    className={`flex flex-col items-center justify-center gap-2 rounded-lg border p-4 text-sm font-medium transition
                    ${formData?.propertyCategory === cat.id
                        ? "border-blue-500 bg-blue-50 text-blue-700"
                        : "border-slate-200 hover:bg-slate-50"
                      }`}
                  >
                    <Icon className="w-6 h-6" />
                    {cat.id}
                  </button>
                );
              })}
            </div>
          </div>

        </div>
      </div>

      {/* ================= LOCATION ================= */}

      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">

        <div className="grid lg:grid-cols-3 gap-6">

          {/* FORM FIELDS */}

          <div className="lg:col-span-2 grid md:grid-cols-2 gap-6">

            <div className="space-y-2">
              <Label>City *</Label>
              <select
                className="h-11 w-full rounded-md border border-slate-200 px-3 text-sm"
                value={formData?.city || ""}
                onChange={(e) => updateField("city", e.target.value)}
              >
                <option value="">Select City</option>
                <option value="delhi">Delhi / NCR</option>
                <option value="mumbai">Mumbai</option>
                <option value="bangalore">Bangalore</option>
                <option value="hyderabad">Hyderabad</option>
              </select>
            </div>

            <div className="space-y-2">
              <Label>Locality *</Label>
              <select
                className="h-11 w-full rounded-md border border-slate-200 px-3 text-sm"
                value={formData?.locality || ""}
                onChange={(e) => updateField("locality", e.target.value)}
              >
                <option value="">Select Locality</option>
                <option value="connaught-place">Connaught Place</option>
                <option value="bandra">Bandra</option>
                <option value="koramangala">Koramangala</option>
              </select>
            </div>

            <div className="space-y-2">
              <Label>Building / Tower Name</Label>
              <Input
                value={formData?.buildingName || ""}
                onChange={(e) => updateField("buildingName", e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label>Address *</Label>
              <Input
                value={formData?.address || ""}
                onChange={(e) => updateField("address", e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label>Landmark</Label>
              <Input
                value={formData?.landmark || ""}
                onChange={(e) => updateField("landmark", e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label>Pincode *</Label>
              <Input
                value={formData?.pincode || ""}
                onChange={(e) => updateField("pincode", e.target.value)}
              />
            </div>

          </div>

          {/* MAP */}

          <div className="h-[260px] rounded-xl border overflow-hidden">
            <LocationMap
              setLocation={(coords: any) => updateField("coordinates", coords)}
            />
          </div>

        </div>

      </div>

    </div>
  );
}