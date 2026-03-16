import { useState } from "react";

const propertyTypes = ["Apartment", "Villa", "Builder Floor"];
const bhkOptions = ["1 BHK", "2 BHK", "3 BHK", "4 BHK+"];
const mediaTabs = ["Photos", "Video Tour", "Floor Plan", "360 View"];

const photos = [
  "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=400&q=80",
  "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&q=80",
  "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=400&q=80",
  "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&q=80",
  "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400&q=80",
];

function Toggle({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      onClick={() => onChange(!checked)}
      style={{
        width: 44, height: 24, borderRadius: 12,
        background: checked ? "#22c55e" : "#d1d5db",
        border: "none", cursor: "pointer", position: "relative",
        transition: "background 0.2s", flexShrink: 0,
      }}
    >
      <span style={{
        position: "absolute", top: 2,
        left: checked ? 22 : 2,
        width: 20, height: 20, borderRadius: "50%",
        background: "#fff", transition: "left 0.2s",
        boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
      }} />
    </button>
  );
}

function ChipGroup({ options, selected, onSelect }: { options: string[]; selected: string; onSelect: (v: string) => void }) {
  return (
    <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
      {options.map((opt) => {
        const active = selected === opt;
        return (
          <button key={opt} onClick={() => onSelect(opt)} style={{
            padding: "4px 12px", borderRadius: 6,
            border: active ? "1.5px solid #2563eb" : "1.5px solid #d1d5db",
            background: active ? "#eff6ff" : "#fff",
            color: active ? "#2563eb" : "#374151",
            fontSize: 13, fontWeight: active ? 600 : 400,
            cursor: "pointer", transition: "all 0.15s",
          }}>
            {opt}
          </button>
        );
      })}
    </div>
  );
}

export default function Step3Media({ formData, setFormData }: any) {
  const [activeMediaTab, setActiveMediaTab] = useState("Photos");
  const [selectedPropertyType, setSelectedPropertyType] = useState(formData?.propertyType || "Apartment");
  const [selectedBHK, setSelectedBHK] = useState(formData?.bhkType ? `${formData.bhkType} BHK` : "2 BHK");
  const [liveMeeting, setLiveMeeting] = useState(true);
  const [enableVC, setEnableVC] = useState(true);
  const [activeSlot, setActiveSlot] = useState("Today");
  const [priceMax, setPriceMax] = useState(75);
  const priceMin = 45;

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 256px", gap: 16, alignItems: "start" }}>

      {/* ═══════════════ LEFT MAIN COLUMN ═══════════════ */}
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>

        {/* Upload Project Media */}
        <div style={{ background: "#fff", borderRadius: 12, padding: "18px 20px", boxShadow: "0 1px 3px rgba(0,0,0,0.07)" }}>
          <h2 style={{ fontSize: 15, fontWeight: 700, color: "#111827", margin: "0 0 14px 0" }}>
            Upload Project Media
          </h2>

          {/* Tabs */}
          <div style={{ display: "flex", gap: 6, marginBottom: 14, borderBottom: "1.5px solid #f3f4f6", paddingBottom: 12 }}>
            {mediaTabs.map((tab) => (
              <button key={tab} onClick={() => setActiveMediaTab(tab)} style={{
                display: "flex", alignItems: "center", gap: 5,
                padding: "6px 12px", borderRadius: 8,
                border: activeMediaTab === tab ? "1.5px solid #2563eb" : "1.5px solid #e5e7eb",
                background: activeMediaTab === tab ? "#eff6ff" : "#fff",
                color: activeMediaTab === tab ? "#2563eb" : "#6b7280",
                fontSize: 13, fontWeight: activeMediaTab === tab ? 600 : 400, cursor: "pointer",
              }}>
                {tab === "Photos" && (
                  <svg width="13" height="13" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <circle cx="8.5" cy="8.5" r="1.5" />
                    <polyline points="21 15 16 10 5 21" />
                  </svg>
                )}
                {tab === "Video Tour" && (
                  <svg width="13" height="13" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <rect x="2" y="7" width="15" height="10" rx="2" />
                    <polygon points="17 9 22 6 22 18 17 15" />
                  </svg>
                )}
                {tab === "Floor Plan" && (
                  <svg width="13" height="13" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path d="M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3zM13 13h8v8h-8z" />
                  </svg>
                )}
                {tab === "360 View" && (
                  <svg width="13" height="13" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <circle cx="12" cy="12" r="10" />
                    <path d="M2 12h20M12 2a15.3 15.3 0 010 20" />
                  </svg>
                )}
                {tab}
              </button>
            ))}
          </div>

          {/* Upload Area: Drop Zone + Photo Grid */}
          <div style={{ display: "flex", gap: 12 }}>
            {/* Drop Zone */}
            <div style={{
              width: 170, flexShrink: 0,
              border: "2px dashed #93c5fd", borderRadius: 10, background: "#f8faff",
              display: "flex", flexDirection: "column", alignItems: "center",
              justifyContent: "center", gap: 8, cursor: "pointer",
              padding: "20px 12px",
            }}>
              <svg width="30" height="30" fill="none" viewBox="0 0 24 24" stroke="#3b82f6" strokeWidth={1.5}>
                <path d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
              <div style={{ textAlign: "center" }}>
                <p style={{ fontSize: 12, color: "#374151", margin: 0, fontWeight: 500 }}>
                  Drag & Drop Photos / Videos
                </p>
                <p style={{ fontSize: 12, color: "#6b7280", margin: "3px 0 0 0" }}>
                  or{" "}
                  <span style={{ color: "#2563eb", fontWeight: 600, cursor: "pointer" }}>Browse Files</span>
                </p>
              </div>
            </div>

            {/* Photo Grid — 3 columns, 2 rows */}
            <div style={{ flex: 1, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8 }}>
              {photos.map((src, i) => (
                <img key={i} src={src} alt={`property ${i + 1}`} style={{
                  width: "100%", aspectRatio: "4/3",
                  objectFit: "cover", borderRadius: 8, display: "block",
                }} />
              ))}
              <button style={{
                aspectRatio: "4/3", borderRadius: 8,
                border: "1.5px dashed #d1d5db", background: "#f9fafb",
                color: "#2563eb", fontSize: 13, fontWeight: 600, cursor: "pointer",
                display: "flex", flexDirection: "column",
                alignItems: "center", justifyContent: "center", gap: 2,
              }}>
                <span style={{ fontSize: 22, lineHeight: 1 }}>+</span>
                <span>Add More</span>
              </button>
            </div>
          </div>
        </div>

        {/* Basic Details + Location Details — side by side */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>

          {/* Basic Details */}
          <div style={{ background: "#fff", borderRadius: 12, padding: "18px 20px", boxShadow: "0 1px 3px rgba(0,0,0,0.07)" }}>
            <h2 style={{ fontSize: 14, fontWeight: 700, color: "#111827", margin: "0 0 14px 0" }}>Basic Details</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <label style={{ fontSize: 13, color: "#6b7280", minWidth: 90, flexShrink: 0 }}>Project Name</label>
                <input
                  defaultValue={formData?.projectName || "Link2 Heights"}
                  style={{ flex: 1, padding: "6px 9px", border: "1.5px solid #e5e7eb", borderRadius: 7, fontSize: 13, color: "#111827", outline: "none" }}
                />
              </div>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                <label style={{ fontSize: 13, color: "#6b7280", minWidth: 90, flexShrink: 0, paddingTop: 5 }}>Property Type</label>
                <ChipGroup options={propertyTypes} selected={selectedPropertyType} onSelect={setSelectedPropertyType} />
              </div>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                <label style={{ fontSize: 13, color: "#6b7280", minWidth: 90, flexShrink: 0, paddingTop: 5 }}>BHK</label>
                <ChipGroup options={bhkOptions} selected={selectedBHK} onSelect={setSelectedBHK} />
              </div>
            </div>
          </div>

          {/* Location Details */}
          <div style={{ background: "#fff", borderRadius: 12, padding: "18px 20px", boxShadow: "0 1px 3px rgba(0,0,0,0.07)" }}>
            <h2 style={{ fontSize: 14, fontWeight: 700, color: "#111827", margin: "0 0 14px 0" }}>Location Details</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 11 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <label style={{ fontSize: 13, color: "#6b7280", minWidth: 64, flexShrink: 0 }}>City</label>
                <input
                  defaultValue={formData?.city || "Delhi"}
                  style={{ flex: 1, padding: "6px 9px", border: "1.5px solid #e5e7eb", borderRadius: 7, fontSize: 13, color: "#111827", outline: "none" }}
                />
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <label style={{ fontSize: 13, color: "#6b7280", minWidth: 64, flexShrink: 0 }}>Locality</label>
                <select style={{ flex: 1, padding: "6px 9px", border: "1.5px solid #e5e7eb", borderRadius: 7, fontSize: 13, color: "#111827", outline: "none", background: "#fff", cursor: "pointer" }}>
                  <option>Siddharth Vihar</option>
                  <option>Vasundhara</option>
                </select>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <label style={{ fontSize: 13, color: "#6b7280", minWidth: 64, flexShrink: 0 }}>Landmark</label>
                <select style={{ flex: 1, padding: "6px 9px", border: "1.5px solid #e5e7eb", borderRadius: 7, fontSize: 13, color: "#111827", outline: "none", background: "#fff", cursor: "pointer" }}>
                  <option>Near Metro Station</option>
                  <option>Near Park</option>
                </select>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* ═══════════════ RIGHT SIDEBAR ═══════════════ */}
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>

        {/* Live Meeting Setup */}
        <div style={{ background: "#fff", borderRadius: 12, padding: "16px", boxShadow: "0 1px 3px rgba(0,0,0,0.07)" }}>
          {/* Header */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
            <span style={{ fontSize: 14, fontWeight: 700, color: "#111827" }}>Live Meeting Setup</span>
            <Toggle checked={liveMeeting} onChange={setLiveMeeting} />
          </div>

          {/* Enable VC */}
          <div style={{
            display: "flex", alignItems: "center", justifyContent: "space-between",
            background: "#f8faff", border: "1px solid #e0e7ff",
            borderRadius: 8, padding: "9px 10px", marginBottom: 12,
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
              <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="#6366f1" strokeWidth={2}>
                <path d="M15 10l4.553-2.069A1 1 0 0121 8.87v6.26a1 1 0 01-1.447.894L15 14M3 8a2 2 0 012-2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V8z" />
              </svg>
              <span style={{ fontSize: 13, fontWeight: 500, color: "#374151" }}>Enable VC</span>
            </div>
            <Toggle checked={enableVC} onChange={setEnableVC} />
          </div>

          {/* Available Slots */}
          <div style={{ marginBottom: 12 }}>
            <p style={{ fontSize: 12, fontWeight: 600, color: "#374151", margin: "0 0 7px 0" }}>Available Slots</p>
            <div style={{ display: "flex", gap: 5 }}>
              {["Today", "Tomorrow", "Custom"].map((slot) => (
                <button key={slot} onClick={() => setActiveSlot(slot)} style={{
                  flex: 1, padding: "5px 0", borderRadius: 7,
                  border: activeSlot === slot ? "1.5px solid #2563eb" : "1.5px solid #e5e7eb",
                  background: activeSlot === slot ? "#eff6ff" : "#fff",
                  color: activeSlot === slot ? "#2563eb" : "#6b7280",
                  fontSize: 12, fontWeight: activeSlot === slot ? 600 : 400, cursor: "pointer",
                }}>
                  {slot}
                </button>
              ))}
            </div>
          </div>

          {/* Sales Manager */}
          <div style={{ marginBottom: 14 }}>
            <p style={{ fontSize: 12, fontWeight: 600, color: "#374151", margin: "0 0 7px 0" }}>Sales Manager</p>
            <div style={{
              display: "flex", alignItems: "center", justifyContent: "space-between",
              border: "1.5px solid #e5e7eb", borderRadius: 8, padding: "7px 10px", cursor: "pointer",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{
                  width: 28, height: 28, borderRadius: "50%",
                  background: "linear-gradient(135deg, #f97316, #ea580c)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: "#fff", fontSize: 12, fontWeight: 700, flexShrink: 0,
                }}>
                  A
                </div>
                <span style={{ fontSize: 13, fontWeight: 500, color: "#374151" }}>Amit Sharma</span>
              </div>
              <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="#9ca3af" strokeWidth={2}>
                <path d="M6 9l6 6 6-6" />
              </svg>
            </div>
          </div>

          {/* Book Live VC */}
          <button style={{
            width: "100%", padding: "10px", background: "#2563eb", color: "#fff",
            border: "none", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "center", gap: 7, marginBottom: 8,
          }}>
            <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <rect x="3" y="4" width="18" height="18" rx="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            Book Live VC
          </button>

          {/* Schedule Site Visit */}
          <button style={{
            width: "100%", padding: "9px", background: "#fff", color: "#374151",
            border: "1.5px solid #e5e7eb", borderRadius: 8, fontSize: 13, fontWeight: 500,
            cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 7,
          }}>
            <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <rect x="3" y="4" width="18" height="18" rx="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            Schedule Site Visit
          </button>
        </div>

        {/* Pricing & Units */}
        <div style={{ background: "#fff", borderRadius: 12, padding: "16px", boxShadow: "0 1px 3px rgba(0,0,0,0.07)" }}>
          <h2 style={{ fontSize: 14, fontWeight: 700, color: "#111827", margin: "0 0 14px 0" }}>Pricing & Units</h2>

          {/* Price Range */}
          <div style={{ marginBottom: 16 }}>
            <p style={{ fontSize: 12, color: "#6b7280", margin: "0 0 8px 0" }}>Price Range</p>
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 12 }}>
              <div style={{
                flex: 1, padding: "6px 8px", border: "1.5px solid #e5e7eb",
                borderRadius: 7, background: "#f9fafb", textAlign: "center",
                fontSize: 13, fontWeight: 600, color: "#374151",
              }}>
                ₹ {priceMin} L
              </div>
              <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="#9ca3af" strokeWidth={2}>
                <path d="M8 9l4-4 4 4M8 15l4 4 4-4" />
              </svg>
              <div style={{
                flex: 1, padding: "6px 8px", border: "1.5px solid #e5e7eb",
                borderRadius: 7, background: "#f9fafb", textAlign: "center",
                fontSize: 13, fontWeight: 600, color: "#374151",
              }}>
                ₹ {priceMax} L
              </div>
            </div>
            {/* Slider track */}
            <div style={{ position: "relative", height: 6, margin: "0 4px" }}>
              <div style={{ position: "absolute", inset: 0, background: "#e5e7eb", borderRadius: 3 }} />
              <div style={{
                position: "absolute", top: 0, left: `${((priceMin - 10) / 90) * 100}%`,
                width: `${((priceMax - priceMin) / 90) * 100}%`,
                height: "100%", background: "#2563eb", borderRadius: 3,
              }} />
              <input
                type="range" min={10} max={100} value={priceMax}
                onChange={(e) => setPriceMax(Number(e.target.value))}
                style={{ position: "absolute", top: -6, left: 0, width: "100%", opacity: 0, cursor: "pointer", height: 18 }}
              />
              {/* Max thumb */}
              <div style={{
                position: "absolute", top: "50%",
                left: `${((priceMax - 10) / 90) * 100}%`,
                transform: "translate(-50%, -50%)",
                width: 14, height: 14, borderRadius: "50%",
                background: "#2563eb", border: "2px solid #fff",
                boxShadow: "0 0 0 2px #2563eb", pointerEvents: "none",
              }} />
            </div>
          </div>

          {/* Available Units */}
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 7 }}>
              <p style={{ fontSize: 12, color: "#6b7280", margin: 0 }}>Available Units</p>
              <p style={{ fontSize: 13, fontWeight: 700, margin: 0 }}>
                <span style={{ color: "#059669" }}>24</span>{" "}
                <span style={{ color: "#9ca3af", fontWeight: 400 }}>/ 120</span>
              </p>
            </div>
            <div style={{ height: 6, background: "#e5e7eb", borderRadius: 3, overflow: "hidden" }}>
              <div style={{ height: "100%", width: `${(24 / 120) * 100}%`, background: "#2563eb", borderRadius: 3 }} />
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
