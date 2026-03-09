// "use client";
// import { useState } from "react";
// import { cities, propertyTypes, budgets } from "@/app/mock-data/mockPropertyDetilsData.ts";
// // ============================================================
// // HERO SECTION — Matches image exactly:
// // - Full-width skyline photo with warm sunset tones
// // - Bold white heading "FIND YOUR DREAM PROPERTY"
// // - Subtext "Search by City or Location"
// // - White search bar with 3 dropdowns + dark blue SEARCH button
// // ============================================================

// export default function HeroSection() {
//     return (
//         <section
//             className="relative w-full"
//             style={{
//                 backgroundImage:
//                     "url('https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1400&q=80')",
//                 backgroundSize: "cover",
//                 backgroundPosition: "center top",
//                 minHeight: "380px",
//             }}
//         >
//             {/* Dark gradient overlay - matches the image's left-weighted darkness */}
//             <div
//                 className="absolute inset-0"
//                 style={{
//                     background:
//                         "linear-gradient(to right, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.35) 60%, rgba(0,0,0,0.2) 100%)",
//                 }}
//             />

//             {/* Content */}
//             <div className="relative z-10 max-w-6xl mx-auto px-6 pt-14 pb-12">
//                 {/* Heading */}
//                 <h1
//                     className="text-white font-black text-4xl md:text-5xl leading-tight mb-2"
//                     style={{ textShadow: "1px 2px 8px rgba(0,0,0,0.5)", letterSpacing: "0.01em" }}
//                 >
//                     Book live video

//                 </h1>

//                 {/* Subtext */}
//                 <p className="text-gray-200 text-base mb-6 font-normal">
//                     Search by City or Location
//                 </p>

//                 {/* Search Bar */}
//                 <div className="bg-white rounded-md flex flex-col md:flex-row overflow-hidden shadow-lg max-w-3xl">
//                     {/* City */}

//                     {/* Property Type */}


//                     {/* Budget */}
//                 </div>
//             </div>
//         </section>
//     );
// }
import Image from "next/image";

export default function HeroSection() {
    return (
        <section className="relative w-full h-[220px] md:h-[240px] overflow-hidden">

            {/* Background Image */}
            <Image
                src="/images/building.png"
                alt="Skyline Heights"
                fill
                priority
                className="object-cover object-center"
            />

            {/* Left Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#0b2c4a]/90 via-[#0b2c4a]/60 to-transparent" />

            {/* Content */}
            <div className="relative z-10 flex items-center h-full max-w-[1200px] mx-auto px-6 md:px-10">

                <div className="max-w-[520px] text-white">

                    <h1 className="text-[28px] md:text-[34px] font-semibold leading-[1.25] tracking-tight">
                        Book Live Video Call
                        <br />
                        with Skyline Heights
                    </h1>

                    <p className="mt-3 text-[14px] md:text-[15px] text-gray-200 leading-relaxed">
                        Schedule a direct video meeting with Skyline Heights'
                        representative for detailed project information and a live tour.
                    </p>

                </div>

            </div>
        </section>
    );
}