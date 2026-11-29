"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, Github, Mail, FileText, Code2, FlaskConical, Wrench, ShieldCheck, Hand, Menu, ScanLine, Terminal, Fingerprint, Box, Workflow } from "lucide-react";

const destinations = [
  { name: "PORTFOLIO", path: "/portfolio", description: "My work, projects and innovations.", icon: ScanLine },
  { name: "OS", path: "/os", description: "My custom OS built from scratch.", icon: Terminal },
  { name: "LAB", path: "/lab", description: "Experiments, writeups & research.", icon: FlaskConical },
  { name: "TOOLS", path: "https://tools.sharma-raghav.com", description: "Security tools I build & use.", icon: Box },
  { name: "DIGITRUST", path: "https://digitrust.sharma-raghav.com", description: "Digital verification & forensics platform.", icon: Fingerprint },
  { name: "SIGNTRANSLATOR", path: "https://signtranslator.sharma-raghav.com", description: "Bridging communication with sign language.", icon: Hand },
];

function IndiaClock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const update = () => setTime(new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }).format(new Date()));
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);
  return <span>{time || "IST --:--:--"}</span>;
}

export default function HomePage() {
  return (
    <main className="neo-home" id="main-content">
      <header className="neo-header">
        <Link href="/" className="neo-monogram">RS <i /></Link>
        <div className="neo-time"><span className="neo-live-dot" /> INDIA <span>IST</span> <IndiaClock /></div>
        <button className="neo-menu" aria-label="Open navigation" onClick={() => document.getElementById("neo-directory")?.scrollIntoView({ behavior: "smooth" })}><Menu size={27} strokeWidth={1.5} /></button>
      </header>

      <section className="neo-hero">
        <div className="neo-copy">
          <p className="neo-kicker">// CYBERSECURITY ENTHUSIAST</p>
          <h1>RAGHAV<br />SHARMA<span>.</span></h1>
          <p className="neo-mantra">EXPLORE. BREAK. UNDERSTAND. SECURE.</p>
          <p className="neo-intro">I explore how systems break, how evidence tells a story, and how technology can be made more trustworthy.</p>
          <div className="neo-actions">
            <Link href="/portfolio">ENTER PORTFOLIO <ArrowUpRight size={19} /></Link>
            <Link href="/resume">VIEW RESUME <ArrowUpRight size={19} /></Link>
          </div>
        </div>

        <div className="neo-art" aria-hidden="true">
          <div className="neo-orbit neo-orbit-a" /><div className="neo-orbit neo-orbit-b" /><div className="neo-orbit neo-orbit-c" />
          <div className="neo-asteroid">
            <svg viewBox="0 0 560 560" role="presentation">
              <defs><radialGradient id="rock" cx="35%" cy="28%" r="75%"><stop offset="0" stopColor="#777b70"/><stop offset=".28" stopColor="#353a34"/><stop offset=".68" stopColor="#151916"/><stop offset="1" stopColor="#050706"/></radialGradient><filter id="glow"><feGaussianBlur stdDeviation="5" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
              <path d="M280 42 346 64 399 53 438 105 477 143 462 204 495 255 461 310 467 373 409 407 379 466 312 469 260 510 204 479 143 489 111 433 61 398 79 333 42 281 77 224 62 162 119 125 154 72 220 82Z" fill="url(#rock)" stroke="#62695e" strokeOpacity=".65" strokeWidth="2"/>
              <g fill="none" stroke="#9ba68d" strokeOpacity=".35" strokeWidth="1.1"><path d="m280 42 66 22 53-11 39 52 39 38-15 61 33 51-34 55 6 63-58 34-30 59-67 3-52 41-56-31-61 10-32-56-50-35 18-65-37-52 35-57-15-62 57-37 35-53 66 10Z"/><path d="m119 125 107 57 120-118m-226 98 112 90 206-109M77 224l149 48 236-68M42 281l184-9 235 38M79 333l147-61 235 101M111 433l115-161 153 194M204 479l22-207 153 194M312 469l-86-197 235 101"/></g>
              <g fill="#d3e2a0" opacity=".8"><circle cx="226" cy="272" r="3"/><circle cx="346" cy="64" r="2"/><circle cx="438" cy="105" r="2"/><circle cx="461" cy="310" r="2"/><circle cx="111" cy="433" r="2"/><circle cx="312" cy="469" r="2"/></g>
              <path d="M83 315 Q280 110 475 275" fill="none" stroke="#c7f05a" strokeWidth="2" filter="url(#glow)" opacity=".9"/>
            </svg>
          </div>
          <span className="neo-star neo-star-one" /><span className="neo-star neo-star-two" /><span className="neo-star neo-star-three" /><span className="neo-star neo-star-four" />
        </div>

        <div className="neo-social">
          <a href="https://github.com/raghav19sh" target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a>
          <a href="mailto:contact@sharma-raghav.com" aria-label="Email"><Mail /></a>
          <Link href="/resume" aria-label="Resume"><FileText /></Link>
        </div>
        <div className="neo-scroll"><span>SCROLL</span><i /></div>
        <div className="neo-terminal"><p>// SYSTEM OUTPUT</p><span>&gt; Curious mind. Relentless learner.<br />&nbsp;&nbsp;Building a safer digital world. <b /></span></div>
      </section>

      <section className="neo-directory" id="neo-directory" aria-label="Explore destinations">
        {destinations.map((item, i) => {
          const Icon = item.icon;
          const external = item.path.startsWith("http");
          const content = <><span className="neo-card-index">{String(i + 1).padStart(2, "0")}</span><span className="neo-card-corner">⌝</span><Icon className="neo-card-icon" size={42} strokeWidth={1.25} /><strong>{item.name}</strong><small>{item.description}</small><span className="neo-card-link">EXPLORE <ArrowUpRight size={15} /></span></>;
          return external ? <a className="neo-card" key={item.name} href={item.path} target="_blank" rel="noreferrer">{content}</a> : <Link className="neo-card" key={item.name} href={item.path}>{content}</Link>;
        })}
      </section>

      <footer className="neo-footer"><span>© {new Date().getFullYear()} Raghav Sharma</span><span>BUILT WITH PASSION <b>♡</b> SECURING THE FUTURE</span><a href="mailto:contact@sharma-raghav.com">CONTACT@SHARMA-RAGHAV.COM <i /></a></footer>
    </main>
  );
}
