"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const sections = ["Home", "Projects", "Expertise", "About"];

export function Navigation() {
  const [active, setActive] = useState("Home");
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const targets = sections.map(label => document.getElementById(label.toLowerCase())!);
    function update() {
      const current = targets.filter(target => target.getBoundingClientRect().top <= 150);
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      setActive(atBottom ? "About" : sections[Math.max(0, current.length-1)]);
    }
    function closeOutside(event: Event) {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
    };
  }, []);

  const links = sections.map(label => (
    <a
      key={label}
      href={"#" + label.toLowerCase()}
      aria-current={active === label ? "location" : undefined}
      onClick={() => setOpen(false)}
    >
      {label}
      {active === label && (
        <motion.span aria-hidden className="nav-dot hidden md:block" layoutId="active-link" transition={{ duration: reduced ? 0 : 0.3 }} />
      )}
    </a>
  ));

  return (
    <header ref={header} className="site-header" onKeyDown={event => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        trigger.current?.focus();
      }
    }}>
      <div className="page-width header-inner flex items-center justify-between">
        <a href="#home" aria-label="Hashim, home" className="brand inline-flex items-center gap-3" onClick={() => setOpen(false)}>
          <svg viewBox="0 0 42 34" width="39" aria-hidden="true">
            <path d="M10 2H19L9 32H0ZM32 2H41L31 32H22Z" fill="currentColor"/>
            <path d="M17.4 13H31L23.6 21H10Z" fill="var(--mint)"/>
          </svg>
          Hashim
        </a>
        <nav aria-label="Main" className="main-nav hidden md:flex">{links}</nav>
        <div className="flex items-center gap-3">
          <a className="button header-contact" href="#contact" onClick={() => setOpen(false)}>
            Get in touch <ArrowUpRight size={17} />
          </a>
          <button
            ref={trigger}
            className="menu-toggle md:hidden"
            aria-controls={open ? "mobile-nav" : undefined}
            aria-expanded={open}
            aria-label={open ? "Close navigation" : "Open navigation"}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile"
            className="mobile-nav md:hidden"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: reduced ? 0 : 0.2 }}
          >
            <div className="page-width flex flex-col">{links}</div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
