import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Info, MonitorSmartphone, Plus } from "lucide-react";
import { GitHubIcon } from "../../common";
import { repositoryUrl } from "../../content/site";
import type { FeaturedProject } from "../../content/types";
import { Workflow } from "../workflow";
import { WorkflowVisual } from "./workflow-visual";

/** A titled section of a project page. Its id is the target of the page's section index. */
export function ProjectSection({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="project-section" aria-labelledby={id + "-title"}>
      <h2 id={id + "-title"}>{title}</h2>
      {children}
    </section>
  );
}

export function Overview({ project }: { project: FeaturedProject }) {
  const { problem, purpose, audience } = project.overview;
  return (
    <ProjectSection id="overview" title="Project overview">
      <dl className="overview-list">
        <div><dt>The problem</dt><dd>{problem}</dd></div>
        <div><dt>What it does</dt><dd>{purpose}</dd></div>
        <div><dt>Who it’s for</dt><dd>{audience}</dd></div>
      </dl>
      <p className="context-note"><MonitorSmartphone size={18} aria-hidden="true" />{project.context}</p>
    </ProjectSection>
  );
}

export function Features({ project }: { project: FeaturedProject }) {
  return (
    <ProjectSection id="features" title="Key features">
      <ul className="feature-grid" role="list">
        {project.features.map((feature, index) => (
          <li key={feature.title}>
            <span className="mono" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            <h3>{feature.title}</h3>
            <p>{feature.body}</p>
          </li>
        ))}
      </ul>
      {project.scope && (
        <div className="scope">
          <div>
            <h3><Check size={18} aria-hidden="true" /> Working end to end</h3>
            <ul>{project.scope.implemented.map(item => <li key={item}>{item}</li>)}</ul>
          </div>
          <div>
            <h3><Info size={18} aria-hidden="true" /> Interface only in this build</h3>
            <ul>{project.scope.interfaceOnly.map(item => <li key={item}>{item}</li>)}</ul>
          </div>
        </div>
      )}
    </ProjectSection>
  );
}

export function Stack({ project }: { project: FeaturedProject }) {
  return (
    <ProjectSection id="stack" title="Technology stack">
      <dl className="stack-list">
        {project.stackGroups.map(group => (
          <div key={group.label}>
            <dt>{group.label}</dt>
            <dd>{group.items.map(item => <span key={item}>{item}</span>)}</dd>
          </div>
        ))}
      </dl>
    </ProjectSection>
  );
}

export function Highlights({ project }: { project: FeaturedProject }) {
  return (
    <ProjectSection id="engineering" title="Engineering highlights">
      {project.workflow && (
        <div className="workflow-story">
          <Workflow workflow={project.workflow} />
          <WorkflowVisual project={project} />
        </div>
      )}
      <div className="highlight-list">
        {project.highlights.map(({ title, body }, index) => (
          <details key={title} open={index === 0}>
            <summary><h3>{title}</h3><Plus size={20} aria-hidden="true" /></summary>
            <p>{body}</p>
          </details>
        ))}
      </div>
    </ProjectSection>
  );
}

export function Testing({ project }: { project: FeaturedProject }) {
  const { summary, results } = project.testing;
  return (
    <ProjectSection id="testing" title="Testing and quality">
      {results && (
        <dl className="results">
          {results.map(result => (
            <div key={result.label}>
              <dt>{result.label}</dt>
              <dd>{result.value}</dd>
            </div>
          ))}
        </dl>
      )}
      <p className="section-text">{summary}</p>
    </ProjectSection>
  );
}

export function Repository({ project }: { project: FeaturedProject }) {
  const url = repositoryUrl(project.repository);
  return (
    <ProjectSection id="repository" title="Repository">
      <div className="repository flex flex-wrap items-center gap-x-8 gap-y-5">
        <a className="button secondary" href={url} target="_blank" rel="noopener noreferrer">
          <GitHubIcon size={18} /> hashimCS33/{project.repository} <ArrowUpRight size={16} />
        </a>
        {project.report && (
          <a className="text-link" href={url + "/" + project.report.path} target="_blank" rel="noopener noreferrer">
            {project.report.title} <ArrowUpRight size={16} />
          </a>
        )}
      </div>
    </ProjectSection>
  );
}

export function ProjectPager({ previous, next }: { previous: FeaturedProject; next: FeaturedProject }) {
  return (
    <nav className="project-pager" aria-label="More projects">
      <Link href={"/projects/" + previous.slug} className="pager-link">
        <span><ArrowLeft size={16} aria-hidden="true" /> Previous project</span>
        <strong>{previous.name}</strong>
      </Link>
      <Link href="/#projects" className="pager-home">All projects</Link>
      <Link href={"/projects/" + next.slug} className="pager-link next" data-product={next.slug}>
        <span>Next project <ArrowRight size={16} aria-hidden="true" /></span>
        <strong>{next.name}</strong>
        <span>{next.category}</span>
      </Link>
    </nav>
  );
}
