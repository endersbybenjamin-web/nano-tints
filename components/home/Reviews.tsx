import { REVIEWS } from "@/lib/constants";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function Reviews() {
  return (
    <section id="reviews" className="py-20 md:py-28 bg-dark-700 carbon-fiber">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-16">
          <p className="text-red font-bold text-xs tracking-[0.3em] uppercase mb-3">Customer Reviews</p>
          <h2 className="font-[family-name:var(--font-montserrat)] text-3xl md:text-4xl lg:text-5xl font-black text-white mb-4">What Drivers Are Saying</h2>
          <div className="flex justify-center mb-5"><div className="h-1 w-16 bg-red rounded-full" /></div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {REVIEWS.map((r, i) => (
            <ScrollReveal key={r.name} delay={i * 100}>
              <div className="bg-dark-600 rounded-xl p-6 border border-white/5 hover:border-red/15 card-hover h-full relative">
                <div className="absolute top-4 right-5 text-red/10">
                  <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24" fill="currentColor"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/></svg>
                </div>
                <div className="flex gap-0.5 mb-3">
                  {[...Array(r.rating)].map((_, j) => (
                    <svg key={j} xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="text-red"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                  ))}
                </div>
                <p className="text-white/55 text-sm leading-relaxed mb-5 italic">&ldquo;{r.text}&rdquo;</p>
                <div>
                  <p className="text-white font-semibold text-sm">{r.name}</p>
                  <p className="text-white/30 text-xs">{r.location}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
