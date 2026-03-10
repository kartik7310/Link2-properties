"use client";
import React, { useState } from "react";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { testimonialData } from "../mock-data/testimonialsData";

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((prev) => (prev === testimonialData.length - 1 ? 0 : prev + 1));
  const prev = () => setCurrent((prev) => (prev === 0 ? testimonialData.length - 1 : prev - 1));

  return (
    <section className="relative bg-[#080c16] py-24 overflow-hidden">
      {/* Dark Theme Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#080c16] via-transparent to-[#080c16] opacity-60 z-10" />
      
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-20">
        
        {/* Left Side: Curved Image from Mockup */}
        <div className="relative">
          <div className="w-full h-[500px] lg:h-[600px] rounded-r-full rounded-tl-[100px] overflow-hidden border-8 border-white/5 shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1000&q=80" 
              alt="Luxury Home" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Right Side: Text & Card */}
        <div className="space-y-8">
          <div>
            <span className="text-purple-500 font-bold tracking-widest text-xs uppercase">
              Testimonials
            </span>
            <h2 className="text-4xl lg:text-5xl font-black text-white mt-4 leading-tight">
              What Our <br /> Clients Say
            </h2>
          </div>

          {/* White Testimonial Card */}
          <div className="bg-white rounded-[40px] p-8 md:p-12 shadow-2xl relative">
            <div className="absolute top-10 right-10 text-purple-100">
              <Quote size={60} fill="currentColor" className="rotate-180" />
            </div>

            <div className="relative z-10">
              <div className="flex items-center gap-4 mb-6">
                <img 
                  src={testimonialData[current].image} 
                  className="w-16 h-16 rounded-full object-cover border-4 border-purple-50"
                  alt={testimonialData[current].name}
                />
                <div>
                  <h4 className="text-lg font-bold text-gray-900">{testimonialData[current].name}</h4>
                  <p className="text-gray-400 text-xs font-bold uppercase tracking-wider">
                    {testimonialData[current].role}
                  </p>
                  <div className="flex gap-1 mt-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} className="text-amber-400 fill-amber-400" />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-gray-600 text-lg leading-relaxed italic">
                "{testimonialData[current].text}"
              </p>
            </div>
          </div>

          {/* Controls: Dots & Arrows */}
          <div className="flex items-center justify-between pt-4">
            <div className="flex gap-3">
              {testimonialData.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-1.5 transition-all duration-300 rounded-full ${
                    current === i ? "w-12 bg-purple-500" : "w-6 bg-white/20"
                  }`}
                />
              ))}
            </div>
            <div className="flex gap-3">
              <button onClick={prev} className="p-3 rounded-full border border-white/10 text-white hover:bg-purple-600 transition-all">
                <ChevronLeft size={20} />
              </button>
              <button onClick={next} className="p-3 rounded-full border border-white/10 text-white hover:bg-purple-600 transition-all">
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}