"use client";

import { useState } from "react";
import Step1BasicAndLocation from "./steps/Step1BasicAndLocation";
import Step3PropertyDetails from "./steps/Step3PropertyDetails";
import Step3AmenitiesAndPricing from "./steps/Step3AmenitiesAndPricing";
import Step5Success from "./steps/Step5Success";
import { ChevronRight, ChevronLeft, Check } from "lucide-react";

const steps = [
  "Basic & Location",
  "Office Details",
  "Amenities & Pricing",
  "Publish",
];

export default function CommercialPropertyForm() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<any>({
    propertyType: "Sell Property",
    iAm: "Owner",
    propertyCategory: "Office Space",
    officeType: "Bare Shell",
    facing: "North",
    forSaleRent: "For Sale",
  });

  const nextStep = () =>
    setCurrentStep((prev) => Math.min(prev + 1, steps.length));
  const prevStep = () => setCurrentStep((prev) => Math.max(prev - 1, 1));

  const handlePublish = () => {
    // Here you would typically make an API call to save the data
    setCurrentStep(4);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const isLastStep = currentStep === 3;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-4 py-8">
      <div className="w-full">
        {/* Stepper Header */}
        <div className="mb-12 relative">
          <div className="flex items-center justify-between">
            {steps.map((label, index) => {
              const stepNumber = index + 1;
              const isActive = index + 1 === currentStep;
              const isPast = index + 1 < currentStep;

              return (
                <div
                  key={label}
                  className="relative flex flex-col items-center z-10 w-1/3"
                >
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-black transition-all duration-300 border-2 ${
                      isActive
                        ? "bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-200 scale-110"
                        : isPast
                          ? "bg-emerald-500 border-emerald-500 text-white"
                          : "bg-white border-slate-200 text-slate-400"
                    }`}
                  >
                    {isPast ? (
                      <Check className="h-5 w-5 stroke-[3px]" />
                    ) : (
                      stepNumber
                    )}
                  </div>
                  <span
                    className={`absolute top-12 whitespace-nowrap text-[11px] font-bold uppercase tracking-wider transition-colors hidden md:block ${
                      isActive ? "text-slate-800" : "text-slate-400"
                    }`}
                  >
                    {label}
                  </span>
                </div>
              );
            })}
          </div>
          {/* Connecting Lines */}
          <div className="absolute top-5 left-[16.666%] right-[16.666%] h-[2px] bg-slate-100 -z-0">
            <div
              className="h-full bg-blue-600 transition-all duration-500 ease-in-out"
              style={{
                width: `${((currentStep - 1) / (steps.length - 1)) * 100}%`,
              }}
            />
          </div>
        </div>

        {/* Form Content Wrapper */}
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 min-h-[500px]">
          {currentStep === 1 && (
            <Step1BasicAndLocation
              formData={formData}
              setFormData={setFormData}
            />
          )}
          {currentStep === 2 && (
            <Step3PropertyDetails
              formData={formData}
              setFormData={setFormData}
            />
          )}
          {currentStep === 3 && (
            <Step3AmenitiesAndPricing
              formData={formData}
              setFormData={setFormData}
            />
          )}
          {currentStep === 4 && <Step5Success />}

          {/* Navigation Buttons */}
          {currentStep < 4 && (
            <div className="flex items-center justify-between mt-12 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
              <div>
                {currentStep > 1 && (
                  <button
                    onClick={prevStep}
                    className="h-10 px-8 rounded-xl border border-slate-200 bg-white text-slate-600 font-bold text-sm hover:bg-slate-50 transition-all flex items-center gap-2"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    Previous
                  </button>
                )}
              </div>
              {!isLastStep && (
                <button
                  onClick={nextStep}
                  className="h-10 px-10 rounded-xl bg-blue-600 text-white font-bold text-sm hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all active:scale-95 flex items-center gap-3 ml-auto group"
                >
                  Continue
                  <div className="h-6 w-6 rounded-lg bg-white/20 flex items-center justify-center group-hover:bg-white/30 transition-colors">
                    <ChevronRight className="h-4 w-4 text-white" />
                  </div>
                </button>
              )}
              {isLastStep && (
                <button
                  onClick={handlePublish}
                  className="h-10 px-8 sm:px-10 rounded-xl bg-amber-500 text-white font-bold text-sm hover:bg-amber-600 shadow-lg shadow-amber-200 transition-all active:scale-95 flex items-center gap-3 ml-auto group"
                >
                  <span className="hidden sm:inline">Publish Property</span>
                  <span className="sm:hidden">Publish</span>
                  <div className="h-6 w-6 rounded-lg bg-white/20 flex items-center justify-center group-hover:bg-white/30 transition-colors">
                    <Check className="h-4 w-4 text-white" />
                  </div>
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
