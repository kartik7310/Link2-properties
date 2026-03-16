"use client";

import { useState } from "react";
// import Sidebar from "./Sidebar";
import Step1BasicInfo from "./steps/Step1BasicInfo";
import Step2Location from "./steps/Step2Location";
import Step3Media from "./steps/Step3Media";
import Step4Amenities from "./steps/Step4Amenities";
import Step5Pricing from "./steps/Step5Pricing";
import Step6Publish from "./steps/Step6Publish";
import { Button } from "@/components/ui/button";
import { ChevronRight, ChevronLeft, Check } from "lucide-react";

const steps = [
  "Basic Info",
  "Location",
  "Media",
  "Amenities",
  "Pricing",
  "Publish",
];

export default function AddPropertyForm() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<any>({
    propertyType: "Apartment",
    possessionStatus: "Ready to Move",
    bhkType: "2",
  });

  const nextStep = () => setCurrentStep((prev) => Math.min(prev + 1, steps.length));
  const prevStep = () => setCurrentStep((prev) => Math.max(prev - 1, 1));

  const isLastStep = currentStep === steps.length;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-4 py-6">
      {/* Main Form Area */}
      <div className="w-full">


        {/* Stepper Header */}
        <div className="mb-8 relative">
          <div className="flex items-center justify-between">
            {steps.map((label, index) => {
              const stepNumber = index + 1;
              const isActive = stepNumber === currentStep;
              const isPast = stepNumber < currentStep;

              return (
                <div key={label} className="relative flex flex-col items-center z-10">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-black transition-all duration-300 border-2 ${isActive
                      ? "bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-200 scale-110"
                      : isPast
                        ? "bg-emerald-500 border-emerald-500 text-white"
                        : "bg-white border-slate-200 text-slate-400"
                      }`}
                  >
                    {isPast ? <Check className="h-5 w-5 stroke-[3px]" /> : stepNumber}
                  </div>
                  <span
                    className={`absolute top-12 whitespace-nowrap text-[11px] font-bold uppercase tracking-wider transition-colors ${isActive ? "text-slate-800" : "text-slate-400"
                      }`}
                  >
                    {label}
                  </span>
                </div>
              );
            })}
          </div>
          {/* Connecting Lines */}
          <div className="absolute top-5 left-0 w-full h-[2px] bg-slate-100 -z-0">
            <div
              className="h-full bg-blue-600 transition-all duration-500 ease-in-out"
              style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
            />
          </div>
        </div>

        {/* Form Content Wrapper */}
        <div className="mt-15 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          {currentStep === 1 && <Step1BasicInfo formData={formData} setFormData={setFormData} />}
          {currentStep === 2 && <Step2Location formData={formData} setFormData={setFormData} />}
          {currentStep === 3 && <Step3Media formData={formData} setFormData={setFormData} />}
          {currentStep === 4 && <Step4Amenities formData={formData} setFormData={setFormData} />}
          {currentStep === 5 && <Step5Pricing formData={formData} setFormData={setFormData} />}
          {currentStep === 6 && <Step6Publish />}

          {/* Navigation Buttons (High Fidelity) */}
          {!isLastStep && (
            <div className="flex items-center justify-between mt-12 bg-white/50 backdrop-blur-sm p-5 rounded-2xl border border-slate-100 shadow-sm">
              <div>
                {currentStep > 1 && (
                  <button
                    onClick={prevStep}
                    className="h-10 px-8 rounded-xl border border-slate-200 bg-white text-slate-600 font-black text-sm hover:bg-slate-50 transition-all flex items-center gap-2"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    Previous Step
                  </button>
                )}
              </div>
              <button
                onClick={nextStep}
                className="h-10 px-10 rounded-xl bg-blue-600 text-white font-black text-sm hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all active:scale-95 flex items-center gap-3 ml-auto group"
              >
                {currentStep === steps.length - 1 ? "Finish & Publish" : "Next Step"}
                <div className="h-6 w-6 rounded-lg bg-white/20 flex items-center justify-center group-hover:bg-white/30 transition-colors">
                  <ChevronRight className="h-4 w-4 text-white" />
                </div>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
