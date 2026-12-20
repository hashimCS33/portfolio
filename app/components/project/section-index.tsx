"use client";

import { useLocale } from "../../i18n/use-locale";

import { useEffect, useState } from "react";

/** Sticky list of the page's sections that marks the one currently being read. */
export function SectionIndex({ sections }: { sections: { id: string; label: string }[] }) {
  const { t } = useLocale();
  const [active, setActive] = useState(sections[0].id);

  useEffect(() => {
    const targets = sections.map(section => document.getElementById(section.id)).filter(Boolean) as HTMLElement[];
    function update() {
      // The active section is the last one whose top has passed a line a third of the way down.
      const line = window.innerHeight / 3;
      const passed = targets.filter(target => target.getBoundingClientRect().top <= line);
      setActive((passed.at(-1) ?? targets[0]).id);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [sections]);

  return (
    <nav className="section-index" aria-label={t("On this page")}>
      <ol>
        {sections.map(section => (
          <li key={section.id}>
            <a href={"#" + section.id} aria-current={active === section.id ? "location" : undefined}>
              {section.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
