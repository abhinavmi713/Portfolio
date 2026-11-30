"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { toggleTheme } from "@/lib/theme";
import CommandPalette from "./CommandPalette";

const SECTIONS = [
  ["work", "Work"],
  ["experience", "Experience"],
  ["stack", "Stack"],
  ["about", "About"],
  ["contact", "Contact"],
];

export default function Header() {
  const pathname = usePathname();
  const [stuck, setStuck] = useState(false);
  const [active, setActive] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  // Shadow once scrolled, and a reading-progress bar driven by a CSS variable.
  useEffect(() => {
    const onScroll = () => {
      setStuck(window.scrollY > 8);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      document.documentElement.style.setProperty("--progress", max > 0 ? String(window.scrollY / max) : "0");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section currently in the middle of the screen (home page only).
  useEffect(() => {
    if (pathname !== "/") return setActive("");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    SECTIONS.forEach(([id]) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [pathname]);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      }
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => setMenuOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
  }, [menuOpen]);

  return (
    <header className="topbar" data-stuck={stuck}>
      <div className="progress" aria-hidden="true" />
      <div className="wrap nav">
        <Link className="logo" href="/" aria-label="Abhinav Kumar, home">
          <span className="logo-mark" aria-hidden="true">ak</span>
          <span>abhinav.kumar</span>
        </Link>
        <nav className="navlinks" aria-label="Primary">
          {SECTIONS.map(([id, label]) => (
            <Link key={id} href={`/#${id}`} aria-current={active === id ? "true" : undefined}>{label}</Link>
          ))}
          <Link href="/resume" aria-current={pathname === "/resume" ? "page" : undefined}>Résumé</Link>
        </nav>
        <div className="navtools">
          <button className="chip-k" type="button" onClick={() => setPaletteOpen(true)} aria-label="Open command menu">
            Search <kbd>⌘K</kbd>
          </button>
          <button className="iconbtn" type="button" onClick={toggleTheme} aria-label="Toggle light or dark theme">
            <svg className="icon-sun" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </svg>
            <svg className="icon-moon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
            </svg>
          </button>
          <button className="iconbtn menu-btn" type="button" onClick={() => setMenuOpen((v) => !v)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} aria-controls="mobile-menu">
            <span className="burger" data-open={menuOpen} aria-hidden="true"><i /><i /></span>
          </button>
        </div>
      </div>
      <div id="mobile-menu" className="mobile-menu" data-open={menuOpen} hidden={!menuOpen}>
        <nav aria-label="Mobile">
          {SECTIONS.map(([id, label], i) => (
            <Link key={id} href={`/#${id}`} onClick={() => setMenuOpen(false)} style={{ transitionDelay: `${i * 40}ms` }}>
              <span className="mm-i">0{i + 1}</span>{label}
            </Link>
          ))}
          <Link href="/resume" onClick={() => setMenuOpen(false)}><span className="mm-i">06</span>Résumé</Link>
        </nav>
        <button className="btn btn-ghost mm-search" type="button" onClick={() => { setMenuOpen(false); setPaletteOpen(true); }}>Search the site</button>
      </div>
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </header>
  );
}
