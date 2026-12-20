"use client";

import { useLocale } from "./i18n/use-locale";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";

import { LanguageSwitch } from "./components/language-switch";
import { localPath } from "./i18n/locale";

const sections = ["Home", "Projects", "Expertise", "About"] as const;

/**
 * Site header. On the home page it tracks the section in view. On other pages, pass `current`
 * to mark a section as active; the links then lead back to sections of the home page.
 */
export function Navigation({ current }: { current?: string }) {
  const { lang, t } = useLocale();
  const home = current === undefined;
  const prefix = home ? "" : localPath(lang);
  const [active, setActive] = useState(current ?? "Home");
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    function closeOutside(event: Event) {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
    };
  }, []);

  useEffect(() => {
    if (!home) return;
    const targets = sections.map(label => document.getElementById(label.toLowerCase())!);
    function update() {
      const current = targets.filter(target => target.getBoundingClientRect().top <= 150);
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      setActive(atBottom ? "About" : sections[Math.max(0, current.length-1)]);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [home]);

  const links = sections.map(label => (
    <Link
      key={label}
      href={prefix + "#" + label.toLowerCase()}
      aria-current={active === label ? (home ? "location" : "true") : undefined}
      onClick={() => setOpen(false)}
    >
      {t(label)}
      {active === label && <span aria-hidden className="nav-dot hidden md:block" />}
    </Link>
  ));

  return (
    <header ref={header} className="site-header" onKeyDown={event => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        trigger.current?.focus();
      }
    }}>
      <div className="page-width header-inner flex items-center justify-between">
        <Link href={prefix + "#home"} aria-label={t("Hashim, home")} className="brand inline-flex items-center gap-3" onClick={() => setOpen(false)}>
          <svg viewBox="0 0 38 32" width="38" aria-hidden="true">
            <path d="M9 1h10L10 31H0zM28 1h10l-9 30H19z" fill="currentColor"/>
            <path d="M17.6 11.5h6L21 20.5h-6z" fill="var(--signal)"/>
          </svg>
          {t("Hashim")}
        </Link>
        <nav aria-label={t("Main")} className="main-nav hidden md:flex">{links}</nav>
        <div className="header-tools flex items-center gap-3">
          <LanguageSwitch />
          <Link className="button header-contact" href={prefix + "#contact"} onClick={() => setOpen(false)}>
            {t("Get in touch")} <ArrowUpRight size={17} />
          </Link>
          <button
            ref={trigger}
            className="menu-toggle md:hidden"
            aria-controls={open ? "mobile-nav" : undefined}
            aria-expanded={open}
            aria-label={t(open ? "Close navigation" : "Open navigation")}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label={t("Mobile")} className="mobile-nav md:hidden">
          <div className="page-width flex flex-col">{links}</div>
        </nav>
      )}
    </header>
  );
}
