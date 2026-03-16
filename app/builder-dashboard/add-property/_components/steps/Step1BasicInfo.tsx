import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function Step1BasicInfo({ formData, setFormData }: any) {
  const updateField = (field: string, value: any) => {
    setFormData((prev: any) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-8 border-b pb-4">
        <h2 className="text-xl font-bold text-slate-800">Basic Information</h2>
        <p className="text-sm text-slate-500">Enter the primary details of your property</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Property Title */}
        <div className="space-y-2">
          <Label htmlFor="propertyTitle" className="text-sm font-semibold text-slate-700">
            Property Title <span className="text-red-500">*</span>
          </Label>
          <Input 
            id="propertyTitle" 
            placeholder="e.g. DLF Magnolias" 
            className="h-11 border-slate-200 focus:border-blue-500 focus:ring-blue-500"
            value={formData?.propertyTitle}
            onChange={(e) => updateField("propertyTitle", e.target.value)}
          />
        </div>

        {/* Builder / Developer */}
        <div className="space-y-2">
          <Label htmlFor="builder" className="text-sm font-semibold text-slate-700">
            Builder / Developer <span className="text-red-500">*</span>
          </Label>
          <select
            id="builder"
            className="flex h-11 w-full rounded-md border border-slate-200 bg-transparent px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-600 disabled:cursor-not-allowed disabled:opacity-50"
            value={formData?.builder}
            onChange={(e) => updateField("builder", e.target.value)}
          >
            <option value="" disabled>Select Builder</option>
            <option value="dlf">DLF</option>
            <option value="godrej">Godrej Properties</option>
            <option value="tata">Tata Housing</option>
            <option value="sobha">Sobha Realty</option>
          </select>
        </div>

        {/* Property Type */}
        <div className="col-span-full space-y-3">
          <Label className="text-sm font-semibold text-slate-700">Property Type</Label>
          <div className="flex flex-wrap gap-3">
            {["Apartment", "Villa", "Builder Floor", "Plot", "Penthouse"].map((type) => (
              <label
                key={type}
                className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl border px-6 py-2.5 text-sm font-medium transition-all ${
                  formData?.propertyType === type
                    ? "border-blue-600 bg-blue-50 text-blue-700 shadow-sm"
                    : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50"
                }`}
              >
                <input 
                  type="radio" 
                  name="propertyType" 
                  value={type} 
                  className="hidden" 
                  checked={formData?.propertyType === type}
                  onChange={() => updateField("propertyType", type)}
                />
                {type}
              </label>
            ))}
          </div>
        </div>

        {/* BHK Type */}
        <div className="space-y-2">
          <Label htmlFor="bhkType" className="text-sm font-semibold text-slate-700">BHK Type</Label>
          <select
            id="bhkType"
            className="flex h-11 w-full rounded-md border border-slate-200 bg-transparent px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-600"
            value={formData?.bhkType}
            onChange={(e) => updateField("bhkType", e.target.value)}
          >
            <option value="" disabled>Select BHK</option>
            <option value="1">1 BHK</option>
            <option value="2">2 BHK</option>
            <option value="3">3 BHK</option>
            <option value="4">4 BHK</option>
            <option value="4+">4+ BHK</option>
          </select>
        </div>

        {/* Carpet Area */}
        <div className="space-y-2">
          <Label htmlFor="carpetArea" className="text-sm font-semibold text-slate-700">Carpet Area</Label>
          <div className="relative">
            <Input 
              id="carpetArea" 
              placeholder="0" 
              className="h-11 pr-16 border-slate-200" 
              value={formData?.carpetArea}
              onChange={(e) => updateField("carpetArea", e.target.value)}
            />
            <span className="absolute inset-y-0 right-4 flex items-center text-sm font-medium text-slate-400">
              sq.ft.
            </span>
          </div>
        </div>

        {/* Possession Status */}
        <div className="col-span-full space-y-3">
          <Label className="text-sm font-semibold text-slate-700">Possession Status</Label>
          <div className="flex flex-wrap gap-3">
            {["Ready to Move", "Under Construction", "New Launch"].map((status) => (
              <label
                key={status}
                className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl border px-6 py-2.5 text-sm font-medium transition-all ${
                  formData?.possessionStatus === status
                    ? "border-blue-600 bg-blue-50 text-blue-700 shadow-sm"
                    : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50"
                }`}
              >
                <input 
                  type="radio" 
                  name="possessionStatus" 
                  value={status} 
                  className="hidden" 
                  checked={formData?.possessionStatus === status}
                  onChange={() => updateField("possessionStatus", status)}
                />
                {status === "Ready to Move" && <span className="h-2 w-2 rounded-full bg-green-500" />}
                {status === "Under Construction" && <span className="h-2 w-2 rounded-full bg-orange-500" />}
                {status}
              </label>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
