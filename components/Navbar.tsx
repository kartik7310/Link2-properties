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

import { LogOut } from "lucide-react";
import { useAuth } from "@/lib/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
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

        {user ? (
          <div className="flex items-center gap-4">
            <Link
              href={user.role === 'SUPER_ADMIN' ? '/admin-dashboard' : user.role === 'SELLER' ? '/seller-dashboard' : user.role === 'BUILDER' ? '/builder-dashboard' : '/profile'}
              className="flex items-center gap-2 group"
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center border ${isTransparent ? 'border-white/50 text-white' : 'border-purple-200 text-purple-600 bg-purple-50'}`}>
                <User size={16} />
              </div>
              <span className={`text-sm font-medium ${isTransparent ? 'text-white' : 'text-gray-700 group-hover:text-purple-600'}`}>
                {user.name || 'User'}
              </span>
            </Link>
            <button
              onClick={logout}
              className={`p-2 rounded-full transition-colors ${isTransparent ? 'text-white hover:bg-white/10' : 'text-gray-500 hover:text-purple-600 hover:bg-purple-50'}`}
              title="Logout"
            >
              <LogOut size={18} />
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className={`text-sm font-semibold ${isTransparent ? 'text-white/90 hover:text-white' : 'text-gray-600 hover:text-purple-600'}`}
            >
              Log in
            </Link>
            <Link
              href="/signup"
              className="bg-purple-600 hover:bg-purple-700 text-white font-semibold px-5 py-2 rounded-full transition-colors text-sm shadow-sm"
            >
              Sign up
            </Link>
          </div>
        )}

        <Link
          href="/properties"
          className={`p-2 rounded-full transition-colors ${isTransparent ? 'text-white hover:bg-white/10' : 'text-gray-500 hover:text-purple-600 hover:bg-purple-50'}`}
        >
          <LayoutGrid size={20} />
        </Link>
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
        <div className="absolute top-full left-0 w-full bg-white border-t border-gray-100 shadow-xl md:hidden animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="flex flex-col p-6 gap-5">
            {user && (
              <div className="flex items-center gap-3 pb-4 border-b border-gray-50">
                <div className="w-10 h-10 rounded-full bg-purple-50 border border-purple-100 flex items-center justify-center text-purple-600 font-bold">
                  {user.name?.[0] || 'U'}
                </div>
                <div>
                  <div className="font-bold text-gray-900">{user.name}</div>
                  <div className="text-xs text-gray-500 uppercase tracking-wider font-semibold">{user.role}</div>
                </div>
              </div>
            )}
            
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-gray-700 font-semibold hover:text-purple-600 transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}

            {user ? (
              <button
                onClick={() => {
                  logout();
                  setMenuOpen(false);
                }}
                className="flex items-center justify-center gap-2 bg-gray-100 text-gray-700 py-3 rounded-full font-bold hover:bg-gray-200 transition-colors"
              >
                <LogOut size={18} />
                Logout
              </button>
            ) : (
              <div className="grid grid-cols-2 gap-3 mt-2">
                <Link
                  href="/login"
                  className="flex items-center justify-center py-3 rounded-full font-bold text-gray-700 border border-gray-200 hover:bg-gray-50"
                  onClick={() => setMenuOpen(false)}
                >
                  Log in
                </Link>
                <Link
                  href="/signup"
                  className="flex items-center justify-center bg-purple-600 text-white py-3 rounded-full font-bold hover:bg-purple-700"
                  onClick={() => setMenuOpen(false)}
                >
                  Sign up
                </Link>
              </div>
            )}

            <Link
              href="/properties"
              className="flex items-center justify-center gap-2 bg-purple-50 text-purple-600 py-3 rounded-full font-bold hover:bg-purple-100 transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              <Plus size={18} />
              Add Property
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}