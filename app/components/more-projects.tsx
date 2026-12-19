"use client";

import { useState } from "react";
import { ArrowUpRight, Droplet, GraduationCap } from "lucide-react";
import { school } from "../content/more-projects";
import { CaseStudyDialog } from "./case-study-dialog";

export function MoreProjects() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <h3 className="additional-title">More projects</h3>
      <div className="additional grid md:grid-cols-2">
        <button className="flex items-center text-left" onClick={() => setOpen(true)} aria-haspopup="dialog">
          <GraduationCap /><span>{school.name}<span className="category">{school.category}</span></span>
          <ArrowUpRight className="ml-auto" size={19} />
        </button>
        <div className="flex items-center">
          <Droplet /><span>Water Wise<span className="category">Graduation project</span></span>
        </div>
      </div>
      {open && <CaseStudyDialog project={school} onClose={() => setOpen(false)} />}
    </>
  );
}
