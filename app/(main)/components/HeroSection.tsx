"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import { featuredProjects } from "../../mock-data/mockData2";

const YOUTUBE_URL = "https://www.youtube.com/watch?v=dQw4w9WgXcQ";
const AUTO_SLIDE_INTERVAL = 4000;

export default function HeroSection() {
    const [current, setCurrent] = useState(0);
    const [key, setKey] = useState(0);

    const goTo = (index: number) => {
        setCurrent(index);
        setKey((k) => k + 1);
    };

    const prev = () => goTo(current === 0 ? featuredProjects.length - 1 : current - 1);
    const next = () => goTo(current === featuredProjects.length - 1 ? 0 : current + 1);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrent((c) => {
                const nextIndex = c === featuredProjects.length - 1 ? 0 : c + 1;
                setKey((k) => k + 1);
                return nextIndex;
            });
        }, AUTO_SLIDE_INTERVAL);
        return () => clearInterval(timer);
    }, []);

    const active = featuredProjects[current];

    return (
        <section className="relative w-full h-[500px] md:h-[700px] bg-gray-900 overflow-hidden">

            {/* Background image — right to left */}
            {featuredProjects.map((project, i) => (
                <div
                    key={`bg-${project.id}-${i === current ? key : i}`}
                    className={`absolute inset-0 bg-cover bg-center ${i === current ? "animate-slideLeft" : "opacity-0"}`}
                    style={{ backgroundImage: `url('${project.image}')` }}
                />
            ))}
            <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-transparent z-10" />

            {/* Watermark */}
            <div className="absolute inset-0 z-10 hidden md:flex items-center justify-center pointer-events-none overflow-hidden">
                <span
                    className="font-black select-none whitespace-nowrap"
                    style={{
                        fontSize: "clamp(100px, 10vw, 200px)",
                        letterSpacing: "0.25em",
                        transform: "translateY(10%)",
                        color: "transparent",
                        WebkitTextStroke: "2px rgba(255,255,255,0.2)",
                    }}
                >
                    REALESTICS
                </span>
            </div>

            {/* Text — bottom to top */}
            <div className="relative z-20 flex flex-col justify-center h-full px-6 md:px-16 max-w-2xl pt-10 md:pt-20">
                <p
                    key={`badge-${key}`}
                    className="text-purple-300 text-sm font-semibold tracking-widest uppercase mb-3 animate-slideUp"
                    style={{ animationDelay: "0ms" }}
                >
                    Your Luxury Residence
                </p>
                <h1
                    key={`h1-${key}`}
                    className="text-white text-4xl md:text-6xl font-black leading-tight mb-5 animate-slideUp"
                    style={{ animationDelay: "150ms" }}
                >
                    Top Notch Living Space For Life
                </h1>
                <p
                    key={`p-${key}`}
                    className="text-gray-300 text-base mb-8 animate-slideUp"
                    style={{ animationDelay: "300ms" }}
                >
                    Over 1 million+ homes for sale available on the website, we can
                    match you with a house you will want to call home.
                </p>
                <div
                    key={`btn-${key}`}
                    className="animate-slideUp"
                    style={{ animationDelay: "450ms" }}
                >
                    <Link
                        href="/properties"
                        className="inline-flex w-fit bg-purple-600 hover:bg-purple-700 text-white font-semibold px-8 py-3 rounded-full transition-colors"
                    >
                        Explore Properties
                    </Link>
                </div>
            </div>

            {/* YouTube Circle — bottom to top */}
            <div
                className="absolute right-24 top-1/2 -translate-y-1/2 z-20 hidden lg:block animate-slideUp"
                style={{ animationDelay: "500ms" }}
            >
                <a href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer">
                    <div className="relative w-36 h-36 rounded-full border-4 border-amber-400 overflow-hidden shadow-2xl group cursor-pointer">
                        <img
                            src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&q=80"
                            alt="Watch Video"
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/40 transition-colors">
                            <div className="bg-white rounded-full p-3 shadow-lg group-hover:scale-110 transition-transform">
                                <Play size={18} className="text-purple-700 fill-purple-700 ml-0.5" />
                            </div>
                        </div>
                    </div>
                    <div className="absolute inset-0 rounded-full border-4 border-amber-400/50 animate-ping pointer-events-none" />
                </a>
            </div>

            {/* Bottom bar */}
            <div className="absolute bottom-0 left-0 right-0 z-20 flex items-center justify-between px-6 md:px-16 py-5 bg-black/30 backdrop-blur-sm">

                {/* Left — left to right */}
                <div
                    key={`project-${key}`}
                    className="text-white animate-slideRight hidden sm:block"
                    style={{ animationDelay: "0ms" }}
                >
                    <p className="text-gray-400 text-xs">Featured Project</p>
                    <p className="font-bold text-base md:text-lg">{active.name}</p>
                </div>

                {/* Center — dots */}
                <div className="flex items-center gap-5 text-white/60 text-sm">
                    {featuredProjects.map((_, i) => (
                        <button
                            key={i}
                            onClick={() => goTo(i)}
                            className={`transition-all ${i === current ? "text-white font-bold scale-125" : "hover:text-white"}`}
                        >
                            {String(i + 1).padStart(2, "0")}
                        </button>
                    ))}
                </div>

                {/* Right — arrows */}
                <div className="flex gap-2">
                    <button
                        onClick={prev}
                        className="w-10 h-10 rounded-full border border-white/40 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
                    >
                        <ChevronLeft size={18} />
                    </button>
                    <button
                        onClick={next}
                        className="w-10 h-10 rounded-full border border-white/40 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
                    >
                        <ChevronRight size={18} />
                    </button>
                </div>

            </div>

        </section>
    );
}