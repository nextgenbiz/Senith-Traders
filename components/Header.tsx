"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import Image from "next/image";
const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Products & Services", href: "/products" },
  { label: "Why Choose Us", href: "/why-choose-us" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white shadow-md py-3"
          : "bg-white/95 backdrop-blur-sm py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo
          <Link href="/" className="flex-shrink-0">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-[#2D5016] rounded-sm flex items-center justify-center">
                <span className="text-white font-black text-sm">ST</span>
              </div>
              <span className="text-[#2D5016] font-black text-xl tracking-tight uppercase">
                Senthil Traders
              </span>
            </div>
          </Link> */}
          <Link href="/" className="flex items-center">
  <Image
    src="/logo2.png"
    alt="Senthil Traders"
    width={200}
    height={100}
    className="h-auto w-auto max-h-15"
    priority
  />
</Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-base font-semibold tracking-wide transition-colors duration-200 ${
                  pathname === link.href
                    ? "text-[#2D5016]"
                    : "text-[#1A1A1A] hover:text-[#2D5016]"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <Link
              href="/contact"
              className="bg-[#2D5016] text-white px-6 py-2.5 rounded-sm font-bold text-sm tracking-wide hover:bg-[#1E3A0F] transition-colors duration-200 uppercase"
            >
              Get Bulk Quote
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden text-[#2D5016] p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Nav */}
        {mobileOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-gray-100">
            <nav className="flex flex-col gap-4 pt-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`text-sm font-semibold tracking-wide ${
                    pathname === link.href
                      ? "text-[#2D5016]"
                      : "text-[#1A1A1A] hover:text-[#2D5016]"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="bg-[#2D5016] text-white px-6 py-2.5 rounded-sm font-bold text-sm tracking-wide text-center uppercase mt-2"
              >
                Get Bulk Quote
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
