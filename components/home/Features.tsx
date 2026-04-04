import ScrollReveal from "@/components/ui/ScrollReveal";

const FEATURES = [
  { title: "Adjustable Shade", desc: "Instantly switch between 5% and 70% tint with a single button press. Dark for privacy, light for night driving.", icon: <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg> },
  { title: "99% UV Protection", desc: "Block harmful UV rays that damage your interior and your skin. Medical-grade protection built into every film.", icon: <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg> },
  { title: "Heat Rejection", desc: "Block up to 90% of infrared heat. Your AC works less, your car stays cooler, and you save on fuel.", icon: <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M14 14.76V3.5a2.5 2.5 0 00-5 0v11.26a4.5 4.5 0 105 0z"/></svg> },
  { title: "Patented Technology", desc: "Liquid Crystal (Gen II) and SPD (Pro) technologies — the same tech used in Boeing 787 Dreamliner windows.", icon: <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg> },
  { title: "Easy Installation", desc: "Professional-grade film designed for DIY or shop installation. Comes with everything you need.", icon: <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"/></svg> },
  { title: "Durable & Long-Lasting", desc: "Automotive-grade materials built to last. Scratch-resistant, bubble-free, and backed by our warranty.", icon: <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg> },
];

export default function Features() {
  return (
    <section id="features" className="py-20 md:py-28 bg-dark-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-16">
          <p className="text-red font-bold text-xs tracking-[0.3em] uppercase mb-3">Why NanoTint</p>
          <h2 className="font-[family-name:var(--font-montserrat)] text-3xl md:text-4xl lg:text-5xl font-black text-white mb-4">The Smart Choice</h2>
          <div className="flex justify-center mb-5"><div className="h-1 w-16 bg-red rounded-full" /></div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((f, i) => (
            <ScrollReveal key={f.title} delay={i * 80}>
              <div className="bg-dark-600 rounded-xl p-7 border border-white/5 hover:border-red/15 card-hover h-full group">
                <div className="w-12 h-12 rounded-lg bg-red/8 flex items-center justify-center text-red mb-5 group-hover:bg-red group-hover:text-white transition-all duration-400">{f.icon}</div>
                <h3 className="font-[family-name:var(--font-montserrat)] text-lg font-bold text-white mb-2">{f.title}</h3>
                <p className="text-white/45 text-sm leading-relaxed">{f.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
