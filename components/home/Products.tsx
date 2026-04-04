import Image from "next/image";
import { PRODUCTS, COMPANY } from "@/lib/constants";
import ScrollReveal from "@/components/ui/ScrollReveal";

function Stars({ rating, count }: { rating: number; count: number }) {
  return (
    <div className="flex items-center gap-2 mb-4">
      <div className="flex gap-0.5">
        {[...Array(5)].map((_, i) => (
          <svg key={i} xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="text-red"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
        ))}
      </div>
      <span className="text-white/40 text-xs">{rating} ({count} reviews)</span>
    </div>
  );
}

export default function Products() {
  return (
    <section id="products" className="py-20 md:py-28 bg-dark-700 carbon-fiber">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-16">
          <p className="text-red font-bold text-xs tracking-[0.3em] uppercase mb-3">Our Products</p>
          <h2 className="font-[family-name:var(--font-montserrat)] text-3xl md:text-4xl lg:text-5xl font-black text-white mb-4">Choose Your NanoTint</h2>
          <div className="flex justify-center mb-5"><div className="h-1 w-16 bg-red rounded-full" /></div>
          <p className="text-white/40 text-base max-w-xl mx-auto">Two tiers of smart tint technology. Both adjustable. Both patented. Both life-changing.</p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {PRODUCTS.map((p, i) => (
            <ScrollReveal key={p.title} animation={i === 0 ? "left" : "right"}>
              <div className="bg-dark-600 rounded-2xl overflow-hidden border border-white/5 hover:border-red/20 transition-all duration-300 h-full flex flex-col">
                <div className="relative aspect-square">
                  <Image src={p.image} alt={p.title} fill className="object-cover" />
                </div>
                <div className="p-7 flex-1 flex flex-col">
                  <Stars rating={p.rating} count={p.reviews} />
                  <h3 className="font-[family-name:var(--font-montserrat)] text-2xl font-black text-white mb-1">{p.title}</h3>
                  <p className="text-red text-sm font-semibold mb-4">{p.subtitle}</p>
                  <ul className="space-y-2 mb-6">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-white/60 text-sm">
                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-red flex-shrink-0"><polyline points="20 6 9 17 4 12"/></svg>
                        {f}
                      </li>
                    ))}
                  </ul>

                  <div className="space-y-2 mb-6">
                    {p.prices.map((pr) => (
                      <div key={pr.variant} className="flex justify-between items-center text-sm">
                        <span className="text-white/50">{pr.variant}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-white/25 line-through text-xs">${pr.original}</span>
                          <span className="text-white font-bold">${pr.price}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <a href={COMPANY.shopUrl} target="_blank" rel="noopener noreferrer" className="mt-auto block text-center px-6 py-3.5 bg-red text-white font-bold rounded-lg hover:bg-red-dark transition-all duration-300 shadow-md shadow-red/15">
                    Shop {p.title}
                  </a>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
