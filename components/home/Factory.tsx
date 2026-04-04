import Image from "next/image";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function Factory() {
  return (
    <section id="factory" className="py-20 md:py-28 bg-dark-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <ScrollReveal animation="left">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <Image src="/images/tint-car2.jpg" alt="NanoTint Factory" width={800} height={800} className="w-full" />
            </div>
          </ScrollReveal>

          <ScrollReveal animation="right">
            <p className="text-red font-bold text-xs tracking-[0.3em] uppercase mb-3">Factory Direct</p>
            <h2 className="font-[family-name:var(--font-montserrat)] text-3xl md:text-4xl font-black text-white mb-4 leading-tight">
              Manufactured to
              <br /><span className="text-red">Automotive Standards</span>
            </h2>
            <div className="h-1 w-16 bg-red rounded-full mb-6" />
            <p className="text-white/55 text-base leading-relaxed mb-8">
              NanoTint is manufactured using automotive-grade materials and precision-controlled processes to ensure clarity, durability, and long-term performance. Each unit is quality-inspected and performance-tested for UV protection, heat rejection, and reliability.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-dark-600 rounded-xl p-5 border border-white/5 text-center">
                <span className="text-red font-black text-2xl block">99%</span>
                <span className="text-white/35 text-xs uppercase tracking-wider">UV Blocked</span>
              </div>
              <div className="bg-dark-600 rounded-xl p-5 border border-white/5 text-center">
                <span className="text-red font-black text-2xl block">90%</span>
                <span className="text-white/35 text-xs uppercase tracking-wider">Heat Rejected</span>
              </div>
              <div className="bg-dark-600 rounded-xl p-5 border border-white/5 text-center">
                <span className="text-red font-black text-2xl block">5yr+</span>
                <span className="text-white/35 text-xs uppercase tracking-wider">Durability</span>
              </div>
              <div className="bg-dark-600 rounded-xl p-5 border border-white/5 text-center">
                <span className="text-red font-black text-2xl block">QC</span>
                <span className="text-white/35 text-xs uppercase tracking-wider">Tested</span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
