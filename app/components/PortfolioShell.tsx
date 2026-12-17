import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PortfolioMotion from "./PortfolioMotion";
import { IDENTITY } from "@/lib/content";
import "../portfolio.css";

export default function PortfolioShell({ children, works = false }: { children: ReactNode; works?: boolean }) {
  return (
    <div className="portfolio">
      <PortfolioMotion showIntro={!works} />
      <a className="portfolio-skip" href="#main">Skip to content</a>
      <header className="portfolio-header">
        <div className="portfolio-shell portfolio-nav">
          <Link className="portfolio-mark" href="/" aria-label="Arittro, home">arittro<span>.c</span></Link>
          <nav aria-label="Portfolio">
            <Link href="/works" aria-current={works ? "page" : undefined}>Works</Link>
            <Link href="/#experience">About</Link>
            <Link href="/#contact" className="portfolio-nav-cta">Contact <ArrowUpRight size={15} aria-hidden="true" /></Link>
          </nav>
        </div>
      </header>
      <main id="main">{children}</main>
      <footer className="portfolio-dark">
        <div className="portfolio-shell portfolio-footer">
          <Link className="portfolio-mark" href="/">arittro<span>.c</span></Link>
          <div><a href={IDENTITY.github}>GitHub</a><a href={IDENTITY.linkedin}>LinkedIn</a></div>
        </div>
      </footer>
    </div>
  );
}
