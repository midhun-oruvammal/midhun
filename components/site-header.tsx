"use client";

import { motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import face from "@/assets/midhun-face.jpg";

const links = [["about", "About"], ["work", "Work"], ["experience", "Experience"], ["skills", "Skills"], ["contact", "Contact"]];

export function SiteHeader() {
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const line = innerHeight * 0.4;
    const atEnd = y + innerHeight >= document.documentElement.scrollHeight - 4;
    const passed = links.filter(([id]) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= line);
    setActive(atEnd ? "contact" : (passed.at(-1)?.[0] ?? ""));
  });

  return (
    <header className="nav" data-open={open} onKeyDown={(e) => { if (e.key === "Escape") setOpen(false); }}>
      <a href="#top" className="nav-name" onClick={() => setOpen(false)}>
        <Image src={face} alt="" sizes="44px" />
        Midhun O
      </a>
      <button className="nav-toggle" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
        {open ? "Close" : "Menu"}
      </button>
      <nav id="menu" aria-label="Main">
        {links.map(([id, label]) => (
          <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined} onClick={() => setOpen(false)}>
            {active === id && (
              <motion.i layoutId="nav-spot" transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 34 }} />
            )}
            <span>{label}</span>
          </a>
        ))}
        <Link className="btn accent" href="/resume">Resume</Link>
      </nav>
    </header>
  );
}
