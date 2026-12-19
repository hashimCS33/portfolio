"use client";

import { useState, type ReactNode } from "react";
import { List, PanelsTopLeft } from "lucide-react";

export function ProjectView({ count, children }: { count: number; children: ReactNode }) {
  const [compact, setCompact] = useState(false);
  return (
    <div data-view={compact ? "list" : "showcase"}>
      <div className="section-head">
        <h2 id="projects-title">Selected projects<sup>{String(count).padStart(2, "0")}</sup></h2>
        <div className="view-switch" role="group" aria-label="Project layout">
          <button aria-label="Showcase" aria-pressed={!compact} onClick={() => setCompact(false)}>
            <PanelsTopLeft size={17} /><span>Showcase</span>
          </button>
          <button aria-label="List" aria-pressed={compact} onClick={() => setCompact(true)}>
            <List size={18} /><span>List</span>
          </button>
        </div>
      </div>
      {children}
    </div>
  );
}
