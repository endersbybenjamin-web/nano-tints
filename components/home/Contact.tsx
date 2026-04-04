import { COMPANY } from "@/lib/constants";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function Contact() {
  return (
    <section id="contact" className="py-20 md:py-28 bg-dark-700">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-12">
          <p className="text-red font-bold text-xs tracking-[0.3em] uppercase mb-3">Get In Touch</p>
          <h2 className="font-[family-name:var(--font-montserrat)] text-3xl md:text-4xl lg:text-5xl font-black text-white mb-4">Have Questions?</h2>
          <div className="flex justify-center mb-5"><div className="h-1 w-16 bg-red rounded-full" /></div>
          <p className="text-white/40 text-base">Reach out to us and we&apos;ll get back to you quickly.</p>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-10">
          <ScrollReveal animation="left">
            <a href={COMPANY.shopUrl} target="_blank" rel="noopener noreferrer" className="block bg-dark-600 rounded-xl p-6 border border-white/5 hover:border-red/15 card-hover text-center h-full">
              <div className="w-11 h-11 rounded-lg bg-red/8 flex items-center justify-center text-red mx-auto mb-3">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6"/></svg>
              </div>
              <h3 className="text-white font-semibold text-sm mb-1">Shop Online</h3>
              <p className="text-white/30 text-xs">Browse products</p>
            </a>
          </ScrollReveal>
          <ScrollReveal>
            <a href={COMPANY.contactUrl} target="_blank" rel="noopener noreferrer" className="block bg-dark-600 rounded-xl p-6 border border-white/5 hover:border-red/15 card-hover text-center h-full">
              <div className="w-11 h-11 rounded-lg bg-red/8 flex items-center justify-center text-red mx-auto mb-3">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
              </div>
              <h3 className="text-white font-semibold text-sm mb-1">Contact Us</h3>
              <p className="text-white/30 text-xs">Send a message</p>
            </a>
          </ScrollReveal>
          <ScrollReveal animation="right">
            <a href={COMPANY.trackingUrl} target="_blank" rel="noopener noreferrer" className="block bg-dark-600 rounded-xl p-6 border border-white/5 hover:border-red/15 card-hover text-center h-full">
              <div className="w-11 h-11 rounded-lg bg-red/8 flex items-center justify-center text-red mx-auto mb-3">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
              </div>
              <h3 className="text-white font-semibold text-sm mb-1">Track Order</h3>
              <p className="text-white/30 text-xs">Check shipment status</p>
            </a>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
