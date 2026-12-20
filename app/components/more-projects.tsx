"use client";

import { useLocale } from "../i18n/use-locale";

import { useState } from "react";
import { ArrowUpRight, Droplet, GraduationCap } from "lucide-react";
import type { CaseStudy } from "../content/types";
import { CaseStudyDialog } from "./case-study-dialog";

export function MoreProjects({ school }: { school: CaseStudy }) {
  const { t } = useLocale();
  const [open, setOpen] = useState(false);
  return (
    <>
      <h3 className="additional-title">{t("More projects")}</h3>
      <div className="additional grid md:grid-cols-2">
        <button className="flex items-center text-start" onClick={() => setOpen(true)} aria-haspopup="dialog">
          <GraduationCap /><span>{school.name}<span className="category">{school.category}</span></span>
          <ArrowUpRight className="ms-auto" size={19} />
        </button>
        <div className="flex items-center">
          <Droplet /><span>Water Wise<span className="category">{t("Graduation project")}</span></span>
        </div>
      </div>
      {open && <CaseStudyDialog project={school} onClose={() => setOpen(false)} />}
    </>
  );
}
