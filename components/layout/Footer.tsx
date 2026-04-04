import Link from "next/link";
import Image from "next/image";
import { COMPANY } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="bg-dark text-white">
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-red" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <div className="mb-5">
              <Image src="/images/logo.png" alt="Nano Tints" width={140} height={40} className="h-8 w-auto" />
            </div>
            <p className="text-white/30 text-sm leading-relaxed">{COMPANY.description}</p>
          </div>
          <div>
            <h3 className="font-[family-name:var(--font-montserrat)] font-bold text-xs uppercase tracking-[0.2em] text-red/60 mb-5">Quick Links</h3>
            <ul className="space-y-3">
              {[{ label: "Home", href: "/" }, { label: "Products", href: "/#products" }, { label: "Features", href: "/#features" }, { label: "Reviews", href: "/#reviews" }, { label: "Contact", href: "/#contact" }].map((l) => (
                <li key={l.label}><Link href={l.href} className="text-white/30 hover:text-red transition-colors text-sm">{l.label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-[family-name:var(--font-montserrat)] font-bold text-xs uppercase tracking-[0.2em] text-red/60 mb-5">Policies</h3>
            <ul className="space-y-3">
              {["Privacy Policy", "Terms of Service", "Refund Policy", "Shipping Policy"].map((p) => (
                <li key={p}><span className="text-white/30 text-sm">{p}</span></li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-[family-name:var(--font-montserrat)] font-bold text-xs uppercase tracking-[0.2em] text-red/60 mb-5">Shop</h3>
            <div className="space-y-3 text-sm">
              <a href={COMPANY.shopUrl} target="_blank" rel="noopener noreferrer" className="text-white/30 hover:text-red transition-colors block">NanoTint Gen II</a>
              <a href={COMPANY.shopUrl} target="_blank" rel="noopener noreferrer" className="text-white/30 hover:text-red transition-colors block">NanoTint Pro</a>
              <a href={COMPANY.trackingUrl} target="_blank" rel="noopener noreferrer" className="text-white/30 hover:text-red transition-colors block">Track Your Order</a>
              <a href={COMPANY.contactUrl} target="_blank" rel="noopener noreferrer" className="text-white/30 hover:text-red transition-colors block">Contact Us</a>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/20 text-xs">&copy; {new Date().getFullYear()} Nano Tints. All rights reserved.</p>
          <p className="text-white/20 text-xs">Free Worldwide Shipping</p>
        </div>
      </div>
    </footer>
  );
}
