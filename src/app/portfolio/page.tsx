import Link from "next/link";
import { ArrowDown, ArrowLeft, ArrowUpRight, Github, Mail } from "lucide-react";

export const metadata = {
  title: "Raghav Sharma — Cybersecurity & Digital Forensics",
  description: "Cybersecurity projects, digital forensics, security engineering and research by Raghav Sharma.",
};

const featured = [
  {
    index: "01",
    name: "DigiTrust",
    type: "DIGITAL TRUST · MULTIMEDIA FORENSICS",
    description: "An evidence-first framework for evaluating online claims, media and source credibility. Exploring corroboration, provenance, fact-check matching and explainable signals.",
    tags: ["Credibility analysis", "Media forensics", "Evidence-first"],
    href: "https://github.com/raghav19sh/digital-trust",
  },
  {
    index: "02",
    name: "RAIN",
    type: "LOCAL AI · VOICE AUTOMATION",
    description: "A local-first voice assistant experiment with a custom wake word, lightweight inference and an approval layer for actions.",
    tags: ["Python", "Local AI", "Voice interface"],
    href: "https://github.com/raghav19sh",
  },
  {
    index: "03",
    name: "Security Tools",
    type: "WEB SECURITY · UTILITIES",
    description: "A growing collection of browser-based tools for security checks, file workflows and practical everyday utilities—with a focus on privacy and approachable interfaces.",
    tags: ["Web tooling", "Security utilities", "Privacy"],
    href: "https://tools.sharma-raghav.com",
  },
];

const builds = [
  { name: "SignTranslator", category: "COMPUTER VISION", text: "Sign-language translation interface and model/API integration.", href: "https://github.com/raghav19sh/sign-lang-translator" },
  { name: "QRishing Protection", category: "APPLICATION SECURITY", text: "Research and protection concepts for malicious QR destinations.", href: "https://github.com/raghav19sh/Qishing-qr-phishing" },
  { name: "SOC Log Parser", category: "BLUE TEAM · PYTHON", text: "Parsing security logs to support investigation and triage workflows.", href: "https://github.com/raghav19sh/soc-log-parser" },
  { name: "SR-Journal", category: "PRIVACY · MOBILE", text: "Private video journaling with local-first storage and optional cloud.", href: "https://github.com/raghav19sh/SR-Journal" },
  { name: "QR Malware Scanner", category: "SECURITY TOOL", text: "A QR-focused scanning project for suspicious links and payloads.", href: "https://github.com/raghav19sh/qr-malware-scanner" },
  { name: "The Lab", category: "TECHNICAL NOTES", text: "Hands-on experiments, reproducible observations and system investigations.", href: "/lab" },
];

const focus = ["Web & application security", "Vulnerability assessment", "Digital forensics", "Malware analysis", "Incident response", "Network security", "Linux", "Python & automation"];

export default function PortfolioPage() {
  return (
    <main className="portfolio-v2" id="main-content">
      <header className="pv-header">
        <Link href="/" className="pv-brand">RS<span> / </span>PORTFOLIO</Link>
        <nav aria-label="Portfolio navigation">
          <a href="#work">WORK</a><a href="#focus">FOCUS</a><a href="#about">ABOUT</a>
        </nav>
        <Link href="/" className="pv-index"><ArrowLeft size={14} /> INDEX</Link>
      </header>

      <section className="pv-hero">
        <p className="pv-eyebrow"><span className="pv-dot" /> CYBERSECURITY · DIGITAL FORENSICS · ENGINEERING</p>
        <h1>Raghav<br /><span>Sharma.</span></h1>
        <p className="pv-lede">I explore how systems break, how evidence tells a story, and how technology can be made more trustworthy.</p>
        <div className="pv-hero-actions">
          <a className="pv-primary" href="#work">EXPLORE SELECTED WORK <ArrowDown size={15} /></a>
          <Link className="pv-secondary" href="/resume">VIEW RESUME <ArrowUpRight size={15} /></Link>
        </div>
        <div className="pv-hero-meta"><span>INDEPENDENT PROJECTS & RESEARCH</span><span>BASED IN INDIA</span></div>
      </section>

      <section className="pv-section pv-work" id="work">
        <div className="pv-section-head"><div><p className="pv-eyebrow">01 / SELECTED WORK</p><h2>Projects with a<br /><em>purpose.</em></h2></div><p className="pv-section-note">A selection of tools, experiments<br />and ongoing explorations.</p></div>
        <div className="pv-featured">
          {featured.map((project) => <a className="pv-feature" href={project.href} key={project.name} target="_blank" rel="noreferrer">
            <div className="pv-feature-top"><span>{project.index} / FEATURED</span><ArrowUpRight size={17} /></div>
            <p className="pv-project-type">{project.type}</p><h3>{project.name}</h3><p className="pv-project-description">{project.description}</p>
            <div className="pv-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
          </a>)}
        </div>
      </section>

      <section className="pv-section pv-builds">
        <div className="pv-section-head pv-section-head-compact"><div><p className="pv-eyebrow">02 / OTHER BUILDS</p><h2>In the workshop.</h2></div><p className="pv-section-note">Small projects, experiments<br />and work in progress.</p></div>
        <div className="pv-build-list">{builds.map((item, i) => <a className="pv-build" href={item.href} key={item.name} target={item.href.startsWith("http") ? "_blank" : undefined} rel={item.href.startsWith("http") ? "noreferrer" : undefined}><span className="pv-build-number">{String(i + 1).padStart(2, "0")}</span><div className="pv-build-copy"><span>{item.category}</span><h3>{item.name}</h3><p>{item.text}</p></div><ArrowUpRight size={16} /></a>)}</div>
      </section>

      <section className="pv-section pv-focus" id="focus">
        <div className="pv-section-head pv-section-head-compact"><div><p className="pv-eyebrow">03 / TECHNICAL FOCUS</p><h2>Areas of exploration.</h2></div></div>
        <div className="pv-focus-grid">{focus.map((item, i) => <div className="pv-focus-item" key={item}><span>{String(i + 1).padStart(2, "0")}</span>{item}</div>)}</div>
      </section>

      <section className="pv-section pv-about" id="about">
        <p className="pv-eyebrow">04 / BACKGROUND</p><div className="pv-about-grid"><h2>Curiosity,<br />made <em>practical.</em></h2><div className="pv-about-copy"><p>Computer Science graduate focused on Cyber Security & Forensics. I’m interested in practical security, investigation, building useful tools, and learning by testing ideas against real systems.</p><div className="pv-background"><div><span>EDUCATION</span><strong>B.Tech · Computer Science Engineering</strong><small>Cyber Security & Forensics · MIT ADT University, Pune</small></div><div><span>EXPERIENCE</span><strong>Business Analyst Virtual Internship</strong><small>Celonis · Virtual experience</small></div></div></div></div>
      </section>

      <section className="pv-contact">
        <p className="pv-eyebrow">05 / CONTACT</p><h2>Have a problem<br />worth <em>solving?</em></h2><p>Open to meaningful work, collaboration and conversations around security.</p>
        <div className="pv-contact-links"><a href="mailto:contact@sharma-raghav.com"><Mail size={16} /> EMAIL ME <ArrowUpRight size={14} /></a><a href="https://github.com/raghav19sh" target="_blank" rel="noreferrer"><Github size={16} /> GITHUB <ArrowUpRight size={14} /></a><Link href="/resume">RESUME <ArrowUpRight size={14} /></Link></div>
      </section>
      <footer className="pv-footer"><span>RAGHAV SHARMA <span className="pv-dot" /> PORTFOLIO</span><span>© {new Date().getFullYear()} · BUILT TO KEEP EVOLVING</span><Link href="/">BACK TO INDEX ↑</Link></footer>
    </main>
  );
}
