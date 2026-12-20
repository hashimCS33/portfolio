"use client";

import { useLocale } from "../i18n/use-locale";

import { useLayoutEffect, useRef } from "react";
import { ArrowUpRight, BookOpen, X } from "lucide-react";
import { GitHubIcon } from "../common";
import { repositoryUrl } from "../content/site";
import type { CaseStudy } from "../content/types";
import { Workflow } from "./workflow";

/** A short case study in a modal dialog, for projects without a dedicated page. */
export function CaseStudyDialog({ project, onClose }: { project: CaseStudy; onClose: () => void }) {
  const { t } = useLocale();
  const dialog = useRef<HTMLDialogElement>(null);
  const repository = repositoryUrl(project.repository);

  useLayoutEffect(() => {
    const element = dialog.current!;
    const trigger = document.activeElement;
    element.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      element.close();
      document.body.style.overflow = previous;
      if (trigger instanceof HTMLElement) trigger.focus({ preventScroll: true });
    };
  }, []);

  return (
    <dialog
      aria-labelledby="case-title"
      className="case-dialog"
      ref={dialog}
      onCancel={event => { event.preventDefault(); onClose(); }}
      onClick={event => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="dialog-bar flex items-center justify-between">
        <span className="flex items-center gap-2"><BookOpen size={17} /> {t("Case study")}</span>
        <button className="icon-button" onClick={onClose} aria-label={t("Close case study")}><X size={20} /></button>
      </div>
      <div className="case-scroll" tabIndex={0} role="region" aria-labelledby="case-title">
        <article>
          <h2 id="case-title">{project.name}</h2>
          <p className="case-intro">{project.intro}</p>
          <ul className="tags flex flex-wrap gap-2">
            {project.stack.map(tech => <li key={tech}><bdi dir="ltr">{tech}</bdi></li>)}
          </ul>
          {project.workflow && <Workflow workflow={project.workflow} />}
          {project.sections.map(({ title, body }) => (
            <section key={title}>
              <h3>{title}</h3>
              <p>{body}</p>
            </section>
          ))}
          <div className="case-links flex flex-wrap items-center gap-5">
            <a className="button secondary" href={repository} target="_blank" rel="noopener noreferrer">
              <GitHubIcon size={18}/> {t("Repository")} <ArrowUpRight size={16} />
            </a>
            {project.report && (
              <a className="flex items-center gap-2" href={repository + "/" + project.report.path} target="_blank" rel="noopener noreferrer">
                {project.report.title} <ArrowUpRight size={16} />
              </a>
            )}
          </div>
        </article>
      </div>
    </dialog>
  );
}
