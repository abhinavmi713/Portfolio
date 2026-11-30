import Link from "next/link";
import { site } from "@/data/site";

const external = { target: "_blank", rel: "noopener noreferrer" };

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="sf-grid">
        <div className="sf-brand">
          <Link className="logo" href="/" aria-label="Abhinav Kumar, home">
            <span className="logo-mark" aria-hidden="true">ak</span>
            <span>abhinav.kumar</span>
          </Link>
          <p>Full-stack and backend engineer building systems that hold up under load. Based in {site.location}.</p>
        </div>
        <nav className="sf-col" aria-label="Footer">
          <div className="fact-k">Explore</div>
          <Link href="/#work">Work</Link>
          <Link href="/work/learnify">Learnify case study</Link>
          <Link href="/work/sense-cluster">Sense-Cluster case study</Link>
          <Link href="/resume">Résumé</Link>
        </nav>
        <div className="sf-col">
          <div className="fact-k">Elsewhere</div>
          <a href={site.links.github} {...external}>GitHub ↗</a>
          <a href={site.links.linkedin} {...external}>LinkedIn ↗</a>
          <a href={site.links.codeforces} {...external}>Codeforces ↗</a>
          <a href={site.links.leetcode} {...external}>LeetCode ↗</a>
        </div>
        <div className="sf-col">
          <div className="fact-k">Contact</div>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={site.resumePdf} {...external}>Résumé PDF ↓</a>
        </div>
      </div>
      <div className="sf-bottom">
        <span>© {new Date().getFullYear()} {site.name}</span>
        <span>Built with React, Next.js and Tailwind CSS</span>
        <Link href="/#main">Back to top ↑</Link>
      </div>
    </footer>
  );
}
