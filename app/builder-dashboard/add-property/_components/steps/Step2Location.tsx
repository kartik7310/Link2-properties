import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MapPin, Search } from "lucide-react";

export default function Step2Location({ formData, setFormData }: any) {
  const updateField = (field: string, value: any) => {
    setFormData((prev: any) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-8 border-b pb-4">
        <h2 className="text-xl font-bold text-slate-800">Location Details</h2>
        <p className="text-sm text-slate-500">Specify exactly where your property is situated</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Project Name */}
        <div className="col-span-full space-y-2">
          <Label htmlFor="projectName" className="text-sm font-semibold text-slate-700">
            Project / Complex Name <span className="text-red-500">*</span>
          </Label>
          <div className="relative">
            <Input 
              id="projectName" 
              placeholder="Enter project name" 
              className="h-11 pl-10 border-slate-200 focus:border-blue-500"
              value={formData?.projectName}
              onChange={(e) => updateField("projectName", e.target.value)}
            />
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          </div>
        </div>

        {/* Address */}
        <div className="col-span-full space-y-2">
          <Label htmlFor="address" className="text-sm font-semibold text-slate-700">Detailed Address</Label>
          <Input 
            id="address" 
            placeholder="House No, Building Name, Street" 
            className="h-11 border-slate-200" 
            value={formData?.address}
            onChange={(e) => updateField("address", e.target.value)}
          />
        </div>

        {/* City */}
        <div className="space-y-2">
          <Label htmlFor="city" className="text-sm font-semibold text-slate-700">City</Label>
          <select
            id="city"
            className="flex h-11 w-full rounded-md border border-slate-200 bg-transparent px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-600"
            value={formData?.city}
            onChange={(e) => updateField("city", e.target.value)}
          >
            <option value="" disabled>Select City</option>
            <option value="delhi">Delhi / NCR</option>
            <option value="mumbai">Mumbai</option>
            <option value="bangalore">Bangalore</option>
            <option value="hyderabad">Hyderabad</option>
            <option value="pune">Pune</option>
          </select>
        </div>

        {/* Locality */}
        <div className="space-y-2">
          <Label htmlFor="locality" className="text-sm font-semibold text-slate-700">Locality</Label>
          <Input 
            id="locality" 
            placeholder="Search Locality" 
            className="h-11 border-slate-200" 
            value={formData?.locality}
            onChange={(e) => updateField("locality", e.target.value)}
          />
        </div>

        {/* Google Map Pin */}
        <div className="col-span-full space-y-2">
          <Label htmlFor="mapPin" className="text-sm font-semibold text-slate-700">Google Map Link / Pin</Label>
          <div className="relative">
            <Input 
              id="mapPin" 
              placeholder="Paste Google Maps URL or Coordinates" 
              className="h-11 pr-10 border-slate-200" 
              value={formData?.mapPin}
              onChange={(e) => updateField("mapPin", e.target.value)}
            />
            <MapPin className="absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 text-blue-500" />
          </div>
          <p className="text-[10px] text-slate-400 italic mt-1">
            Tip: Drop a pin on Google Maps and copy the link here for better accuracy
          </p>
        </div>

        {/* Landmark */}
        <div className="col-span-full space-y-2">
          <Label htmlFor="landmark" className="text-sm font-semibold text-slate-700">Landmark</Label>
          <Input 
            id="landmark" 
            placeholder="e.g. Near HDFC Bank, Opposite Central Park" 
            className="h-11 border-slate-200" 
            value={formData?.landmark}
            onChange={(e) => updateField("landmark", e.target.value)}
          />
        </div>
      </div>
    </div>
  );
}
