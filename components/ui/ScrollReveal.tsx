"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
type Anim = "up" | "left" | "right" | "scale";
export default function ScrollReveal({ children, className = "", animation = "up", delay = 0 }: { children: ReactNode; className?: string; animation?: Anim; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [v, setV] = useState(false);
  useEffect(() => { const el = ref.current; if (!el) return; const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setV(true); obs.unobserve(el); } }, { threshold: 0.1 }); obs.observe(el); return () => obs.disconnect(); }, []);
  const h: Record<Anim, string> = { up: "opacity-0 translate-y-10", left: "opacity-0 -translate-x-10", right: "opacity-0 translate-x-10", scale: "opacity-0 scale-95" };
  return <div ref={ref} className={`${className} transition-all duration-700 ease-out ${v ? "opacity-100 translate-y-0 translate-x-0 scale-100" : h[animation]}`} style={{ transitionDelay: v ? `${delay}ms` : "0ms" }}>{children}</div>;
}
