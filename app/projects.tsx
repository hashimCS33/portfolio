"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, ArrowUpRight, BookOpen, Droplet, GraduationCap, LayoutGrid, List, X } from "lucide-react";
import { GitHubIcon } from "./common";
import { github, projects, type Project } from "./work";

function Artwork({ id }: { id: Project["id"] }) {
  return (
    <div className={"artwork " + id} aria-hidden="true">
      <div className="art-image" />
    </div>
  );
}

function Workflow({ workflow }: { workflow: NonNullable<Project["workflow"]> }) {
  const [selected, setSelected] = useState(0);
  const reduce = useReducedMotion();
  return (
    <section className="workflow">
      <h3 id="workflow-title">{workflow.title}</h3>
      <div role="group" aria-labelledby="workflow-title" className="workflow-steps flex">
        {workflow.steps.map((step, index) => (
          <button
            key={step.label}
            onClick={() => setSelected(index)}
            aria-pressed={selected === index}
            aria-controls="workflow-detail"
          >
            {step.label}
            {selected === index && (
              <motion.span layoutId="selected-step" transition={{ duration: reduce ? 0 : 0.24 }} />
            )}
          </button>
        ))}
      </div>
      <div id="workflow-detail" aria-live="polite">
        <motion.p
          key={selected}
          initial={reduce ? false : { opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
        >
          {workflow.steps[selected].detail}
        </motion.p>
      </div>
    </section>
  );
}

function CaseStudy({ project, onClose, onNext }: {
  project: Project;
  onClose: () => void;
  onNext: (project: Project) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const repository = github + "/" + project.repository;
  const next = projects[(projects.indexOf(project) + 1) % projects.length];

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

  useLayoutEffect(() => {
    content.current?.scrollTo(0, 0);
    dialog.current?.querySelector("button")?.focus({ preventScroll: true });
  }, [project]);

  return (
    <motion.dialog
      aria-labelledby="case-title"
      data-project={project.id}
      ref={dialog}
      initial={reduce ? false : { opacity: 0, y: 20, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: reduce ? 0 : 12 }}
      transition={{ duration: reduce ? 0 : 0.23 }}
      onCancel={event => { event.preventDefault(); onClose(); }}
      onClick={event => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="dialog-bar flex items-center justify-between">
        <span className="flex items-center gap-2"><BookOpen size={17} /> Case study</span>
        <button className="icon-button" onClick={onClose} aria-label="Close case study"><X size={20} /></button>
      </div>
      <div ref={content} className="case-scroll" tabIndex={0} role="region" aria-labelledby="case-title">
        <motion.article
          key={project.id}
          initial={reduce ? false : { opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.26 }}
        >
          <h2 id="case-title">{project.name}</h2>
          <p className="case-intro">{project.intro}</p>
          <ul className="tags flex flex-wrap gap-2">
            {project.stack.map(tech => <li key={tech}>{tech}</li>)}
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
              <GitHubIcon size={18}/> Repository <ArrowUpRight size={16} />
            </a>
            {project.report && (
              <a className="flex items-center gap-2" href={repository + "/" + project.report.path} target="_blank" rel="noopener noreferrer">
                {project.report.title} <ArrowUpRight size={16} />
              </a>
            )}
          </div>
          <button className="next-project flex items-center justify-between gap-4 w-full" onClick={() => onNext(next)}>
            <span>Next project</span><strong className="inline-flex items-center gap-2">{next.name} <ArrowRight size={18} /></strong>
          </button>
        </motion.article>
      </div>
    </motion.dialog>
  );
}

export function Projects() {
  const [list, setList] = useState(false);
  const [project, setProject] = useState<Project | null>(null);
  const reduce = useReducedMotion();
  const school = projects[3];

  return (
    <section className="section projects" id="projects">
      <div className="section-header flex items-center justify-between">
        <h2>Selected projects</h2>
        <div role="group" aria-label="Project layout" className="layout-switch flex items-center">
          <button aria-label="Grid view" aria-pressed={!list} onClick={() => setList(false)}><LayoutGrid size={18} /></button>
          <button aria-label="List view" aria-pressed={list} onClick={() => setList(true)}><List size={20} /></button>
        </div>
      </div>
      <div className={list ? "project-list" : "project-grid"}>
        {projects.slice(0, 3).map((item, index) => (
          <motion.button
            layout={reduce ? false : "position"}
            transition={{ type: "spring", stiffness: 320, damping: 32, delay: index * 0.025 }}
            className="project"
            key={item.id}
            onClick={() => setProject(item)}
            aria-label={"Read " + item.name + " case study"}
            aria-haspopup="dialog"
          >
            <Artwork id={item.id} />
            <span className="project-info">
              <span className="project-name">{item.name}</span>
              <span className="category">{item.category}</span>
              <span className="tags flex flex-wrap gap-2">
                {item.stack.slice(0,3).map(tech => <span key={tech}>{tech}</span>)}
              </span>
              <span className="read flex items-center gap-2">Case study <ArrowUpRight size={17} /></span>
            </span>
          </motion.button>
        ))}
      </div>
      <h3 className="additional-title">More projects</h3>
      <div className="additional grid md:grid-cols-2">
        <button className="flex items-center text-left" onClick={() => setProject(school)} aria-haspopup="dialog">
          <GraduationCap /><span>{school.name}<span className="category">{school.category}</span></span>
          <ArrowUpRight className="ml-auto" size={19} />
        </button>
        <div className="flex items-center">
          <Droplet /><span>Water Wise<span className="category">Graduation project</span></span>
        </div>
      </div>
      <AnimatePresence>
        {project && (
          <CaseStudy
            project={project}
            onClose={() => setProject(null)}
            onNext={setProject}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
