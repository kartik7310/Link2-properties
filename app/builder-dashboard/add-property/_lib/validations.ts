import { z } from "zod";

// Base Location Schema
export const locationSchema = z.object({
  projectName: z.string().min(1, "Project name is required"),
  address: z.string().min(5, "Address must be at least 5 characters"),
  city: z.string().min(2, "City is required"),
  locality: z.string().min(1, "Locality is required"),
  landmark: z.string().optional(),
  // pincode: z.string().regex(/^\d{6}$/, "Pincode must be 6 digits"),

});

// Residential Specific Schemas
export const residentialStep1Schema = z.object({
  propertyTitle: z.string().min(3, "Title must be at least 3 characters"),
  builderName: z.string().optional(),
  propertyType: z.string().min(1, "Property type is required"),
  bhkType: z.string().min(1, "BHK type is required"),
  possessionStatus: z.string().min(1, "Possession status is required"),
});

export const residentialStep2Schema = locationSchema;

export const residentialStep3Schema = z.object({
  // Media is often checked separately (e.g. at least one photo), 
  // but we can add placeholders if needed.
  photos: z.array(z.any()).min(1, "At least one photo is required"),
});

export const residentialStep5Schema = z.object({
  expectedPrice: z.union([z.string(), z.number()]).transform(v => Number(v)).optional(),
  startingPrice: z.union([z.string(), z.number()]).transform(v => Number(v)).optional(),
  availableUnits: z.union([z.string(), z.number()]).transform(v => Number(v)).optional(),
  bookingAmount: z.union([z.string(), z.number()]).transform(v => Number(v)).optional(),
}).refine(data => data.expectedPrice || data.startingPrice, {
  message: "Price or Starting Price is required",
});

// Commercial Specific Schemas
export const commercialStep1Schema = z.object({
  propertyPurpose: z.string().min(1, "Purpose is required"),
  propertyCategory: z.string().min(1, "Category is required"),
  userType: z.string().min(1, "User type is required"),
  location: locationSchema,
});

export const commercialStep2Schema = z.object({
  officeType: z.string().min(1, "Office type is required"),
  carpetArea: z.union([z.string(), z.number()]).transform(v => Number(v)).refine(v => v > 0, "Carpet area must be positive"),
  floorNumber: z.union([z.string(), z.number()]).transform(v => Number(v)).refine(v => v >= 0, "Floor number cannot be negative"),
});

export const commercialStep3Schema = z.object({
  totalPrice: z.union([z.string(), z.number()]).transform(v => Number(v)).optional(),
  expectedRent: z.union([z.string(), z.number()]).transform(v => Number(v)).optional(),
}).refine(data => data.totalPrice || data.expectedRent, {
  message: "Price or Rent is required",
});

// Helper to get schema by step
export const getStepSchema = (listingType: "RESIDENTIAL" | "COMMERCIAL", step: number) => {
  if (listingType === "RESIDENTIAL") {
    switch (step) {
      case 1: return residentialStep1Schema;
      case 2: return residentialStep2Schema;
      case 3: return residentialStep3Schema;
      // Step 4 (Amenities) often optional
      case 5: return residentialStep5Schema;
      default: return null;
    }
  } else {
    switch (step) {
      case 1: return commercialStep1Schema;
      case 2: return commercialStep2Schema;
      default: return null;
    }
  }
};
