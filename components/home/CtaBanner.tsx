import { COMPANY } from "@/lib/constants";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function CtaBanner() {
  return (
    <section className="py-14 bg-red relative overflow-hidden">
      <div className="absolute inset-0 carbon-fiber opacity-30" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
            <div>
              <h2 className="font-[family-name:var(--font-montserrat)] text-2xl md:text-3xl font-black text-white mb-2">Ready to Upgrade Your Windows?</h2>
              <p className="text-white/80 text-base">Use code <span className="font-black">{COMPANY.promoCode}</span> for {COMPANY.promoDiscount} off. Free worldwide shipping.</p>
            </div>
            <a href={COMPANY.shopUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center px-8 py-4 bg-dark text-white font-bold rounded-lg hover:bg-white hover:text-red transition-all duration-300 shadow-lg hover:-translate-y-0.5 flex-shrink-0">
              Shop Now
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
