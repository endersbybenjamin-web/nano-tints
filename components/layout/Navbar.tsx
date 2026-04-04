"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { COMPANY } from "@/lib/constants";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/#products" },
  { label: "Features", href: "/#features" },
  { label: "Reviews", href: "/#reviews" },
  { label: "Factory", href: "/#factory" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  useEffect(() => { const fn = () => setScrolled(window.scrollY > 20); window.addEventListener("scroll", fn, { passive: true }); return () => window.removeEventListener("scroll", fn); }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Promo bar */}
      <div className={`transition-all duration-500 ${scrolled ? "h-0 opacity-0 overflow-hidden" : "h-auto opacity-100"}`}>
        <div className="bg-red text-center py-2 text-white text-xs font-semibold tracking-wide">
          Limited Time: Save Up To 50% &mdash; Use Code <span className="font-black">{COMPANY.promoCode}</span> for {COMPANY.promoDiscount} Off &mdash; Free Worldwide Shipping
        </div>
      </div>

      <nav className={`transition-all duration-500 ${scrolled ? "bg-dark-800/95 backdrop-blur-md shadow-lg shadow-black/20 border-b border-white/5" : "bg-dark-800/90 backdrop-blur-md border-b border-white/5"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 md:h-18">
          <Link href="/" className="flex items-center">
            <Image src="/images/logo.png" alt="Nano Tints" width={160} height={45} className="h-8 md:h-9 w-auto" priority />
          </Link>

          <div className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map((l) => (
              <Link key={l.label} href={l.href} className="text-[13px] font-medium text-white/60 hover:text-white transition-colors tracking-wide relative after:absolute after:bottom-[-4px] after:left-0 after:h-[2px] after:w-0 after:bg-red after:transition-all after:duration-300 hover:after:w-full">{l.label}</Link>
            ))}
            <a href={COMPANY.shopUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 bg-red text-white text-[13px] font-bold rounded-lg hover:bg-red-dark transition-all duration-300 shadow-md shadow-red/20">
              Shop Now
            </a>
          </div>

          <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden p-2 text-white" aria-label="Menu">
            {mobileOpen ? <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg> : <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>}
          </button>
        </div>
        <div className={`md:hidden overflow-hidden transition-all duration-500 ${mobileOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"} bg-dark-700 border-t border-white/5`}>
          <div className="px-4 py-4 space-y-3">
            {NAV_LINKS.map((l) => <Link key={l.label} href={l.href} onClick={() => setMobileOpen(false)} className="block text-sm font-medium py-2 text-white/60">{l.label}</Link>)}
            <a href={COMPANY.shopUrl} target="_blank" rel="noopener noreferrer" className="block text-center px-5 py-3 bg-red text-white text-sm font-bold rounded-lg">Shop Now</a>
          </div>
        </div>
      </nav>
    </header>
  );
}
