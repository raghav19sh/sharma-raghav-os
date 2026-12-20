"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowDownRight, ArrowUpRight, ArrowRight, Menu, X, ShieldCheck, ScanSearch, Fingerprint, Network, TerminalSquare, Github, Linkedin, Mail } from "lucide-react";
import HeroVisual from "@/components/HeroVisual";

const projects = [
  { n: "01", type: "DIGITAL TRUST / FORENSICS", name: "DigiTrust", copy: "An evidence-first framework for evaluating online claims, media provenance and source credibility.", href: "https://github.com/raghav19sh/digital-trust", tag: "RESEARCH" },
  { n: "02", type: "LOCAL AI / AUTOMATION", name: "RAIN", copy: "A privacy-minded local voice assistant with a custom wake word and human-approved actions.", href: "https://github.com/raghav19sh", tag: "EXPERIMENT" },
  { n: "03", type: "SECURITY ENGINEERING", name: "Security Tools", copy: "A collection of practical browser-based utilities for security checks, analysis and everyday workflows.", href: "https://tools.sharma-raghav.com", tag: "PLATFORM" },
];

const services = [
  { icon: ScanSearch, id: "01", title: "Application security", body: "Understand attack surfaces, validate vulnerabilities and make web applications harder to break." },
  { icon: ShieldCheck, id: "02", title: "Security research", body: "Explore weaknesses, investigate behaviour and turn technical findings into clear evidence." },
  { icon: Fingerprint, id: "03", title: "Digital forensics", body: "Examine artefacts, timelines and signals to understand what happened and why." },
  { icon: Network, id: "04", title: "Security engineering", body: "Build useful tools, automation and practical systems that improve security workflows." },
];

const commands = [
  { label: "RECON", command: "$ recon --target example.com", lines: ["[+] Scope validated", "[+] DNS records collected", "[+] Subdomains enumerated", "[✓] Attack surface mapped"] },
  { label: "ANALYZE", command: "$ analyze --evidence sample.bin", lines: ["[+] File metadata extracted", "[+] SHA-256 fingerprint generated", "[+] Indicators correlated", "[✓] Analysis report prepared"] },
  { label: "SECURE", command: "$ assess --application production", lines: ["[+] Security headers inspected", "[+] Authentication paths reviewed", "[+] Findings prioritized", "[✓] Remediation plan generated"] },
];

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeCommand, setActiveCommand] = useState(0);
  const current = commands[activeCommand] ?? commands[0]!;
  const closeMenu = () => setMenuOpen(false);

  return <main id="main-content" className="ethiack-site">
    <header className="et-nav">
      <Link href="/" className="et-brand" aria-label="Raghav Sharma home"><span className="et-brand-mark">R<span>.</span></span><span>RAGHAV SHARMA<small>SECURITY / RESEARCH / ENGINEERING</small></span></Link>
      <nav className={menuOpen ? "et-links is-open" : "et-links"} aria-label="Main navigation">
        <a href="#expertise" onClick={closeMenu}>EXPERTISE</a><a href="#approach" onClick={closeMenu}>APPROACH</a><a href="#work" onClick={closeMenu}>SELECTED WORK</a><a href="#lab" onClick={closeMenu}>THE LAB</a>
      </nav>
      <a className="et-nav-cta" href="mailto:contact@sharma-raghav.com">LET'S TALK <ArrowUpRight size={15}/></a>
      <button className="et-menu-toggle" aria-label={menuOpen ? "Close navigation" : "Open navigation"} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
    </header>

    <section className="et-hero">
      <div className="et-hero-grid"/>
      <div className="et-hero-copy">
        <p className="et-eyebrow"><i/> INDEPENDENT CYBERSECURITY PRACTICE <span>·</span> INDIA</p>
        <h1>Think like an<br/>attacker. <em>Build</em><br/><em>like a defender.</em></h1>
        <p className="et-hero-desc">I investigate how digital systems behave, uncover where they break, and build technology that makes them more resilient.</p>
        <div className="et-hero-actions"><a className="et-button et-button-red" href="#expertise">EXPLORE CAPABILITIES <ArrowUpRight size={16}/></a><a className="et-text-link" href="#work">DISCOVER MY WORK <ArrowDownRight size={16}/></a></div>
        <div className="et-hero-foot"><span>CYBERSECURITY</span><span>·</span><span>DIGITAL FORENSICS</span><span>·</span><span>ENGINEERING</span></div>
      </div>
      <HeroVisual/>
      <div className="et-hero-index"><span>01</span><i/> <span>04</span></div>
      <a className="et-scroll-cue" href="#intro"><span>SCROLL TO EXPLORE</span><ArrowDownRight size={15}/></a>
    </section>

    <section className="et-intro et-section" id="intro">
      <div className="et-section-label"><span>01 / THE MISSION</span><i/></div>
      <div className="et-intro-content"><p className="et-overline">SECURITY IS NOT A CHECKBOX. IT'S A WAY OF THINKING.</p><h2>Curiosity finds the<br/><em>weakness.</em> Discipline<br/>builds the defence.</h2><p className="et-intro-copy">From application security to digital investigations, my work sits at the intersection of breaking, understanding and improving technology. Every experiment starts with a question. Every result should stand on evidence.</p></div>
    </section>

    <div className="et-marquee" aria-label="Explore · Investigate · Understand · Secure"><div>{Array.from({length:2}).map((_,i)=><span key={i}>EXPLORE <b>✳</b> INVESTIGATE <b>✳</b> UNDERSTAND <b>✳</b> SECURE <b>✳</b> BUILD <b>✳</b></span>)}</div></div>

    <section className="et-expertise et-section" id="expertise">
      <div className="et-section-label"><span>02 / WHAT I DO</span><i/></div>
      <div className="et-section-heading"><div><p className="et-overline">CAPABILITIES</p><h2>Security from<br/><em>every angle.</em></h2></div><p>Practical thinking across offensive security, investigation and engineering. The goal is not noise — it's clarity, evidence and meaningful improvement.</p></div>
      <div className="et-services">{services.map(({icon:Icon,id,title,body})=><article className="et-service" key={id}><div className="et-service-top"><span>{id} / CAPABILITY</span><Icon size={22} strokeWidth={1.4}/></div><h3>{title}</h3><p>{body}</p><span className="et-service-arrow"><ArrowUpRight size={17}/></span></article>)}</div>
    </section>

    <section className="et-platform" id="approach">
      <div className="et-platform-copy"><p className="et-overline">03 / THE METHOD</p><h2>See the signal.<br/><em>Understand</em><br/>the system.</h2><p>Good security work is a process: map what exists, investigate what matters, validate what you find, then make the next move with confidence.</p><a className="et-text-link" href="#lab">EXPLORE THE LAB <ArrowUpRight size={16}/></a></div>
      <div className="et-terminal">
        <div className="et-terminal-bar"><div><i/><i/><i/></div><span>FIELD NOTES / INTERACTIVE SIMULATION</span><span>● LIVE</span></div>
        <div className="et-terminal-tabs">{commands.map((c,i)=><button key={c.label} className={activeCommand===i?"is-active":""} onClick={()=>setActiveCommand(i)}>{c.label}</button>)}</div>
        <div className="et-terminal-body"><p className="et-terminal-path">RAGHAV / SECURITY TOOLKIT / 0{activeCommand+1}</p><h3>{current.command}</h3><div className="et-terminal-output">{current.lines.map((line,i)=><p key={line} style={{animationDelay:(i*110)+"ms"}}><span>{line.startsWith("[✓]")?"✓":"›"}</span> {line.slice(4)}</p>)}</div><div className="et-terminal-status"><span><i/> SIMULATION COMPLETE</span><span>EXIT CODE: 0</span></div><p className="et-terminal-note">Illustrative workflow · No external target is contacted.</p></div>
      </div>
    </section>

    <section className="et-approach et-section">
      <div className="et-section-label"><span>04 / HOW I THINK</span><i/></div><div className="et-approach-grid"><h2>Evidence over<br/><em>assumptions.</em></h2><div className="et-approach-list"><article><span>01</span><div><h3>Observe</h3><p>Start with the system as it is. Gather context before forming a theory.</p></div></article><article><span>02</span><div><h3>Investigate</h3><p>Follow the evidence, test hypotheses and distinguish signal from noise.</p></div></article><article><span>03</span><div><h3>Validate</h3><p>Reproduce findings safely and understand their real-world impact.</p></div></article><article><span>04</span><div><h3>Improve</h3><p>Turn what was learned into practical fixes, tools and better decisions.</p></div></article></div></div>
    </section>

    <section className="et-work et-section" id="work">
      <div className="et-section-label"><span>05 / SELECTED WORK</span><i/></div><div className="et-section-heading"><div><p className="et-overline">BUILT, TESTED, LEARNED</p><h2>Ideas turned<br/>into <em>systems.</em></h2></div><a className="et-text-link" href="https://github.com/raghav19sh" target="_blank" rel="noreferrer">ALL REPOSITORIES <ArrowUpRight size={16}/></a></div>
      <div className="et-projects">{projects.map(p=><a className="et-project" href={p.href} key={p.n} target="_blank" rel="noreferrer"><div className="et-project-meta"><span>{p.n} / {p.type}</span><span className="et-project-tag">{p.tag}</span></div><div className="et-project-main"><h3>{p.name}</h3><p>{p.copy}</p><span className="et-project-arrow"><ArrowUpRight/></span></div></a>)}</div>
    </section>

    <section className="et-lab" id="lab"><div className="et-lab-art"><div className="et-lab-ring et-ring-one"/><div className="et-lab-ring et-ring-two"/><div className="et-lab-cross">+</div><span>RESEARCH / 001</span></div><div className="et-lab-copy"><p className="et-overline">06 / EXPERIMENTS & NOTES</p><h2>Enter<br/>the <em>lab.</em></h2><p>A space for hands-on experiments, technical notes and interactive explorations of how systems work beneath the surface.</p><Link className="et-button et-button-outline" href="/lab">EXPLORE THE LAB <ArrowUpRight size={16}/></Link></div></section>

    <section className="et-contact"><p className="et-overline">HAVE SOMETHING INTERESTING?</p><h2>Let's make<br/>systems <em>stronger.</em></h2><a className="et-button et-button-light" href="mailto:contact@sharma-raghav.com">START A CONVERSATION <ArrowUpRight size={17}/></a><div className="et-contact-orbit"/></section>

    <footer className="et-footer"><div className="et-footer-top"><Link href="/" className="et-brand et-footer-brand"><span className="et-brand-mark">R<span>.</span></span><span>RAGHAV SHARMA<small>SECURITY / RESEARCH / ENGINEERING</small></span></Link><p>Independent thinking.<br/>Practical security.</p><div className="et-social"><a href="https://github.com/raghav19sh" target="_blank" rel="noreferrer" aria-label="GitHub"><Github/></a><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin/></a><a href="mailto:contact@sharma-raghav.com" aria-label="Email"><Mail/></a></div></div><div className="et-footer-bottom"><span>© {new Date().getFullYear()} RAGHAV SHARMA. ALL RIGHTS RESERVED.</span><span>DESIGNED WITH INTENT <b>✳</b> BUILT FOR THE WEB</span><Link href="/resume">RESUME <ArrowUpRight size={13}/></Link></div></footer>
  </main>;
}
