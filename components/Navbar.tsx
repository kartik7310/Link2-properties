"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Search, User, Plus, LayoutGrid } from "lucide-react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Properties", href: "/properties" },
  { label: "Compare", href: "/compare-properties" },
  { label: "Book VC", href: "/book-vc" },
];

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Home pe: scroll hone par white background aaye
  // Baaki pages pe: hamesha white
  const isTransparent = isHome && !scrolled;

  return (
    <nav
      className={`w-full z-50 flex items-center justify-between px-8 py-4 transition-all duration-300 fixed top-0 left-0 right-0 ${
        isTransparent
          ? "bg-transparent"
          : "bg-white border-b border-gray-100 shadow-sm"
      }`}
    >
      {/* Logo */}
      <Link
        href="/"
        className={`flex items-center gap-2 font-black text-xl ${
          isTransparent ? "text-white" : "text-purple-700"
        }`}
      >
        {/* <span>🏠</span> */}
        <span>REALESTICS</span>
      </Link>

      {/* Nav Links */}
      <div className="flex items-center gap-6">
        {navLinks.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-semibold transition-colors ${
                isActive && !isTransparent
                  ? "text-purple-600 border-b-2 border-purple-600 pb-0.5"
                  : isTransparent
                  ? "text-white/80 hover:text-white"
                  : "text-gray-500 hover:text-purple-600"
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </div>

      {/* Right side icons */}
      <div className="flex items-center gap-4">
        <button className={`transition-colors ${isTransparent ? "text-white hover:text-purple-300" : "text-gray-500 hover:text-purple-600"}`}>
          <Search size={20} />
        </button>
        <button className={`transition-colors ${isTransparent ? "text-white hover:text-purple-300" : "text-gray-500 hover:text-purple-600"}`}>
          <User size={20} />
        </button>
        <Link
          href="/properties"
          className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white font-semibold px-5 py-2 rounded-full transition-colors text-sm"
        >
          <Plus size={15} />
          Add Property
        </Link>
        <button className={`transition-colors ${isTransparent ? "text-white hover:text-purple-300" : "text-gray-500 hover:text-purple-600"}`}>
          <LayoutGrid size={20} />
        </button>
      </div>
    </nav>
  );
}