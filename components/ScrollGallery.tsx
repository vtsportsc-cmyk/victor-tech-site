"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { whatsappHref } from "../app/content";
import { trackWhatsAppClick } from "../lib/analytics";

type Item = {
  slug: string;
  name: string;
  kind: string;
  tags: string[];
  blurb: string;
  metric: string;
  accent: string;
  caption?: string;
  audience?: string;
  problem?: string;
  demonstrative?: boolean;
  logo?: string;
};

// Galeria "pinned": o scroll vertical desliza os cards na horizontal,
// com perspectiva 3D (card central reto, laterais inclinados).
export default function ScrollGallery({ items }: { items: Item[] }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobile = window.matchMedia("(max-width: 820px)").matches;
    if (reduce || mobile) {
      setEnabled(false);
      return;
    }
    setEnabled(true);

    let raf = 0;
    const update = () => {
      raf = 0;
      const wrap = wrapRef.current;
      const track = trackRef.current;
      if (!wrap || !track) return;
      const vh = window.innerHeight;
      const vw = window.innerWidth;
      const rect = wrap.getBoundingClientRect();
      const span = wrap.offsetHeight - vh;
      const p = Math.min(1, Math.max(0, -rect.top / Math.max(1, span)));

      const maxX = Math.max(0, track.scrollWidth - vw);
      const x = -p * maxX;
      track.style.transform = `translate3d(${x}px,0,0)`;

      let best = 0, bestD = Infinity;
      cardRefs.current.forEach((c, i) => {
        if (!c) return;
        const r = c.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const d = (cx - vw / 2) / (vw / 2);
        const ad = Math.abs(d);
        const rotY = Math.max(-30, Math.min(30, -d * 27));
        const scale = 1 - Math.min(0.24, ad * 0.17);
        const tz = -Math.min(280, ad * 230);
        const op = 1 - Math.min(0.58, ad * 0.48);
        c.style.transform = `perspective(1500px) translateZ(${tz}px) rotateY(${rotY}deg) scale(${scale})`;
        c.style.opacity = String(op);
        c.style.filter = `brightness(${1 - Math.min(0.4, ad * 0.34)})`;
        c.style.zIndex = String(100 - Math.round(ad * 50));
        if (ad < bestD) { bestD = ad; best = i; }
      });
      setActive((prev) => (prev === best ? prev : best));
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [items.length]);

  const CardInner = ({ p }: { p: Item }) => (
    <>
      <div className="proj-top">
        <span className="kind">{p.kind}</span>
        <span className="metric">{p.demonstrative ? "Projeto demonstrativo" : p.metric}</span>
      </div>
      <div>
        {p.logo && <img src={p.logo} alt={`Logo ${p.name}`} width={56} height={56} loading="lazy" decoding="async" style={{ width: 56, height: 56, borderRadius: 14, marginBottom: 14, border: "1px solid rgba(255,255,255,.12)" }} />}
        <div className="giant">{p.name}</div>
        {p.audience && <p style={{ marginBottom: 6, opacity: 0.82, fontSize: "0.92em" }}><strong>Pra quem:</strong> {p.audience}</p>}
        <p>{p.problem || p.blurb}</p>
      </div>
      <div className="proj-foot">
        <div className="tags">{p.tags.slice(0, 3).map((t) => <span key={t}>{t}</span>)}</div>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
          <Link href={`/projetos/${p.slug}`} className="arrow">Ver detalhes ?</Link>
          <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="arrow" onClick={() => trackWhatsAppClick(`portfolio_demo_${p.slug}`, whatsappHref)}>Quero uma demonstra??o ?</a>
        </div>
      </div>
    </>
  );

  if (!enabled) {
    return (
      <div className="deck">
        {items.map((p) => (
          <div key={p.slug} className={`proj ${p.accent}`}>
            <CardInner p={p} />
          </div>
        ))}
      </div>
    );
  }

  const goNext = () => {
    const lenis = (window as unknown as { __lenis?: { scrollTo: (y: number) => void } }).__lenis;
    const y = window.scrollY + window.innerHeight * 0.82;
    if (lenis) lenis.scrollTo(y);
    else window.scrollTo(0, y);
  };

  return (
    <div className="scroll-gallery" ref={wrapRef} style={{ height: `${120 + items.length * 45}vh` }}>
      <div className="sg-sticky">
        <div className="sg-track" ref={trackRef}>
          {items.map((p, i) => (
            <div
              key={p.slug}
              className={`proj sg-card ${p.accent}`}
              ref={(el) => { cardRefs.current[i] = el; }}
            >
              <CardInner p={p} />
            </div>
          ))}
        </div>
        <div className="sg-caption">
          <span className="sg-cap-title">{items[active]?.caption || items[active]?.name}</span>
          <span className="sg-cap-sub">{items[active]?.kind}{items[active]?.demonstrative ? " ? Projeto demonstrativo" : ""}</span>
        </div>
        <div className="sg-dots">
          <div className="sg-dots-pill">
            {items.map((_, i) => (
              <span key={i} className={`sg-dot ${i === active ? "on" : ""}`} />
            ))}
          </div>
          <button className="sg-next" onClick={goNext} aria-label="Pr?ximo projeto">?</button>
        </div>
      </div>
    </div>
  );
}
