"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition duration-300 
      ${scrolled ? "bg-black shadow-lg" : "bg-black/60 backdrop-blur-md"} text-white`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between h-16">

        {/* Logo */}
<Link href="/"><img src="/d48bb1dc-477b-4376-9f46-426cf0316bbd.png" alt="logo" width={90} className=" rounded-full" /></Link>        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 text-sm md:text-base">
          <li className="hover:text-yellow-400 transition"><Link href="/">الرئيسية</Link></li>
          <li className="hover:text-yellow-400 transition"><Link href="/servisec">خدماتنا</Link></li>
          <li className="hover:text-yellow-400 transition"><Link href="/Projects">أعمالنا</Link></li>
          <li className="hover:text-yellow-400 transition"><Link href="/about">من نحن</Link></li>
          <li className="hover:text-yellow-400 transition"><Link href="/contact">تواصل</Link></li>
        </ul>

        {/* CTA Button */}
        <Link
          href="https://api.whatsapp.com/send?phone=201044845845"
          target="_blank"
          className="hidden md:block bg-yellow-500 hover:bg-yellow-600 text-black px-5 py-2 rounded-lg text-sm font-semibold transition"
        >
          تواصل
        </Link>

        {/* Mobile Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-2xl"
        >
          {open ? "✕" : "☰"}
        </button>

      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden bg-black/95 text-center transition-all duration-300 overflow-hidden ${
          open ? "max-h-96 py-6" : "max-h-0"
        }`}
      >
        <div className="space-y-4">
          <Link href="/" onClick={() => setOpen(false)} className="block hover:text-yellow-400">الرئيسية</Link>
          <Link href="/about" onClick={() => setOpen(false)} className="block hover:text-yellow-400">من نحن</Link>
          <Link href="/servisec" onClick={() => setOpen(false)} className="block hover:text-yellow-400">خدماتنا</Link>
          <Link href="/Projects" onClick={() => setOpen(false)} className="block hover:text-yellow-400">أعمالنا</Link>
          <Link href="/contact" onClick={() => setOpen(false)} className="block hover:text-yellow-400">تواصل</Link>

          <div className="pt-4">
            <Link
              href="https://api.whatsapp.com/send?phone=01044845845"
              target="_blank"
              className="bg-yellow-500 px-6 py-2 rounded-lg text-black font-semibold"
            >
              تواصل معنا
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}