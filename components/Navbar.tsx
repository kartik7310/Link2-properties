"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  Search,
  User,
  Plus,
  LayoutGrid,
  Menu,
  X,
} from "lucide-react";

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
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isTransparent = isHome && !scrolled;

  return (
    <nav
      className={`w-full z-50 flex items-center justify-between px-4 md:px-8 py-4 transition-all duration-300 fixed top-0 left-0 right-0 ${isTransparent
          ? "bg-transparent"
          : "bg-white border-b border-gray-100 shadow-sm"
        }`}
    >
      {/* Logo */}
      <Link
        href="/"
        className={`flex items-center gap-2 font-black text-xl ${isTransparent ? "text-white" : "text-purple-700"
          }`}
      >
        REALESTICS
      </Link>

      {/* Desktop Nav */}
      <div className="hidden md:flex items-center gap-6">
        {navLinks.map((link) => {
          const isActive = pathname === link.href;

          return (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-semibold transition-colors ${isActive && !isTransparent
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

      {/* Desktop Right Icons */}
      <div className="hidden md:flex items-center gap-4">
        <Search
          size={20}
          className={`cursor-pointer ${isTransparent
              ? "text-white hover:text-purple-300"
              : "text-gray-500 hover:text-purple-600"
            }`}
        />

        <User
          size={20}
          className={`cursor-pointer ${isTransparent
              ? "text-white hover:text-purple-300"
              : "text-gray-500 hover:text-purple-600"
            }`}
        />

        <Link
          href="/properties"
          className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white font-semibold px-5 py-2 rounded-full transition-colors text-sm"
        >
          <Plus size={15} />
          Add Property
        </Link>

        <LayoutGrid
          size={20}
          className={`cursor-pointer ${isTransparent
              ? "text-white hover:text-purple-300"
              : "text-gray-500 hover:text-purple-600"
            }`}
        />
      </div>

      {/* Mobile Menu Button */}
      <button
        className={`md:hidden ${isTransparent ? "text-white" : "text-gray-700"
          }`}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <X size={26} /> : <Menu size={26} />}
      </button>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="absolute top-full left-0 w-full bg-white border-t shadow-md md:hidden">
          <div className="flex flex-col p-6 gap-5">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-gray-700 font-medium hover:text-purple-600"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}

            <Link
              href="/properties"
              className="flex items-center justify-center gap-2 bg-purple-600 text-white py-2 rounded-full font-semibold"
            >
              <Plus size={16} />
              Add Property
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}