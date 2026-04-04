"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { COMPANY } from "@/lib/constants";

export default function Hero() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => setLoaded(true), []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-dark">
      <div className="absolute inset-0">
        <Image src="/images/tint-car1.jpg" alt="Smart window tint technology" fill className="object-cover opacity-30" priority />
        <div className="absolute inset-0 bg-gradient-to-b from-dark via-dark/80 to-dark" />
      </div>

      <div className="absolute top-0 left-0 right-0 h-[2px] bg-red" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-40 pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <div>
            <div className={`transition-all duration-1000 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
              <span className="inline-block px-4 py-1.5 bg-red/10 border border-red/20 rounded-full text-red text-xs font-bold uppercase tracking-wider mb-6">Save Up To 50% — Limited Time</span>
            </div>

            <h1 className={`font-[family-name:var(--font-montserrat)] text-4xl md:text-5xl lg:text-6xl font-black text-white leading-[1.1] mb-6 transition-all duration-1000 delay-200 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
              Smart Adjustable
              <br /><span className="text-red">Window Tint</span>
            </h1>

            <div className={`h-1 w-20 bg-red rounded-full mb-6 transition-all duration-1000 delay-300 ${loaded ? "opacity-100" : "opacity-0"}`} />

            <p className={`text-white/60 text-lg leading-relaxed mb-8 max-w-lg transition-all duration-1000 delay-400 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
              {COMPANY.description}
            </p>

            <div className={`flex flex-col sm:flex-row gap-4 transition-all duration-1000 delay-600 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
              <a href={COMPANY.shopUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center px-8 py-4 bg-red text-white font-bold text-base rounded-lg hover:bg-red-dark transition-all duration-300 shadow-lg shadow-red/25 hover:-translate-y-0.5">
                Shop Now
              </a>
              <a href="/#products" className="inline-flex items-center justify-center px-8 py-4 text-white font-semibold border-2 border-white/15 rounded-lg hover:border-red hover:bg-red/10 transition-all duration-300">
                View Products
              </a>
            </div>
          </div>

          {/* Product image */}
          <div className={`transition-all duration-1000 delay-500 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <div className="relative">
              <Image src="/images/product-gen2.jpg" alt="NanoTint Gen II Smart Tint" width={600} height={600} className="w-full rounded-2xl shadow-2xl shadow-red/10" />
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className={`absolute bottom-0 left-0 right-0 border-t border-white/5 bg-dark-700/80 backdrop-blur-sm carbon-fiber transition-all duration-1000 delay-1000 ${loaded ? "opacity-100" : "opacity-0"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div><span className="text-red font-black text-xl block">99%</span><span className="text-white/40 text-xs uppercase tracking-wider">UV Blocked</span></div>
          <div><span className="text-red font-black text-xl block">5-70%</span><span className="text-white/40 text-xs uppercase tracking-wider">Adjustable Shade</span></div>
          <div><span className="text-red font-black text-xl block">69+</span><span className="text-white/40 text-xs uppercase tracking-wider">5-Star Reviews</span></div>
          <div><span className="text-red font-black text-xl block">Free</span><span className="text-white/40 text-xs uppercase tracking-wider">Worldwide Shipping</span></div>
        </div>
      </div>
    </section>
  );
}
