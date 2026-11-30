"use client";

import { useEffect, useRef } from "react";
import BrowserFrame from "./BrowserFrame";

const LAYERS = [
  { src: "/images/projects/helpdesk.webp", alt: "HelpDesk admin dashboard", url: "helpdesk · admin", depth: 0.35, cls: "layer-back" },
  { src: "/images/projects/sensecluster.webp", alt: "Sense-Cluster catching a duplicate question at 90% similarity", url: "sense-cluster · ask", depth: 0.6, cls: "layer-mid" },
  { src: "/images/projects/learnify.webp", alt: "Learnify course page", url: "learnify · course", depth: 1, cls: "layer-front" },
];

// Three real project screens, fanned out, drifting gently toward the pointer.
export default function HeroStack() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - (r.left + r.width / 2)) / r.width;
      const y = (e.clientY - (r.top + r.height / 2)) / r.height;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.setProperty("--px", x.toFixed(3));
        el.style.setProperty("--py", y.toFixed(3));
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="hero-stack" ref={ref} aria-label="Screens from three projects">
      {LAYERS.map((l, i) => (
        <div key={l.src} className={`stack-layer ${l.cls}`} style={{ "--depth": l.depth, animationDelay: `${0.25 + i * 0.15}s` }}>
          <BrowserFrame src={l.src} alt={l.alt} url={l.url} priority={i === 2} sizes="(max-width: 1000px) 90vw, 560px" />
        </div>
      ))}
      <div className="chip chip-a" aria-hidden="true"><b>8.5×</b> throughput</div>
      <div className="chip chip-b" aria-hidden="true"><b>90%</b> match · duplicate caught</div>
      <div className="chip chip-c" aria-hidden="true"><b>76 ms</b> search p95</div>
    </div>
  );
}
