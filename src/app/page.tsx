"use client";

import Link from "next/link";
import { ArrowUpRight, Code2, FileText, Wrench, ShieldCheck, Github, Mail, FlaskConical, Hand } from "lucide-react";

const destinations = [
  { name: "Portfolio", path: "/portfolio", label: "Selected work & background", icon: FileText },
  { name: "OS", path: "/os", label: "Interactive personal workspace", icon: Code2 },
  { name: "The Lab", path: "/lab", label: "Experiments & technical notes", icon: FlaskConical },
  { name: "Tools", path: "https://tools.sharma-raghav.com", label: "Browser-based utilities", icon: Wrench },
  { name: "DigiTrust", path: "https://digitrust.sharma-raghav.com", label: "Digital trust project", icon: ShieldCheck },
  { name: "SignTranslator", path: "https://signtranslator.sharma-raghav.com", label: "Sign-language translation", icon: Hand },
];

export default function HomePage() {
  return (
    <main className="minimal-home" id="main-content">
      <header className="mh-header"><Link href="/" className="mh-brand">RAGHAV SHARMA</Link><span>PERSONAL WEBSPACE / 2026</span><a href="mailto:contact@sharma-raghav.com">CONTACT <ArrowUpRight size={13} /></a></header>
      <section className="mh-hero">
        <p className="mh-label"><span /> CYBERSECURITY · DIGITAL FORENSICS · SOFTWARE</p>
        <h1>Raghav Sharma<span>.</span></h1>
        <p className="mh-description">Building, investigating, and exploring technology—with security and curiosity at the center.</p>
        <div className="mh-hero-links"><Link href="/portfolio">PORTFOLIO <ArrowUpRight size={14} /></Link><Link href="/resume">RESUME <ArrowUpRight size={14} /></Link><a href="https://github.com/raghav19sh" target="_blank" rel="noreferrer"><Github size={14} /> GITHUB <ArrowUpRight size={14} /></a></div>
      </section>
      <section className="mh-directory" aria-label="Projects and destinations"><div className="mh-directory-head"><span>DIRECTORY</span><span>06 DESTINATIONS</span></div>{destinations.map((item,i)=>{const Icon=item.icon;const external=item.path.startsWith("http");return external?<a className="mh-row" key={item.name} href={item.path} target="_blank" rel="noreferrer"><span className="mh-index">{String(i+1).padStart(2,"0")}</span><Icon size={17} strokeWidth={1.5}/><span className="mh-row-copy"><strong>{item.name}</strong><small>{item.label}</small></span><ArrowUpRight size={15}/></a>:<Link className="mh-row" key={item.name} href={item.path}><span className="mh-index">{String(i+1).padStart(2,"0")}</span><Icon size={17} strokeWidth={1.5}/><span className="mh-row-copy"><strong>{item.name}</strong><small>{item.label}</small></span><ArrowUpRight size={15}/></Link>})}</section>
      <footer className="mh-footer"><span>INDIA · INDEPENDENT PROJECTS</span><span>© {new Date().getFullYear()} RAGHAV SHARMA</span><a href="mailto:contact@sharma-raghav.com"><Mail size={13}/> GET IN TOUCH</a></footer>
    </main>
  );
}
