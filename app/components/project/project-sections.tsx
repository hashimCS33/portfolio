import { localPath, type Locale } from "../../i18n/locale";
import { translator } from "../../i18n/messages";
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

export function Overview({ project, lang }: { project: FeaturedProject; lang: Locale }) {
  const t = translator(lang);
  const { problem, purpose, audience } = project.overview;
  return (
    <ProjectSection id="overview" title={t("Project overview")}>
      <dl className="overview-list">
        <div><dt>{t("The problem")}</dt><dd>{problem}</dd></div>
        <div><dt>{t("What it does")}</dt><dd>{purpose}</dd></div>
        <div><dt>{t("Who it’s for")}</dt><dd>{audience}</dd></div>
      </dl>
      <p className="context-note"><MonitorSmartphone size={18} aria-hidden="true" />{project.context}</p>
    </ProjectSection>
  );
}

export function Features({ project, lang }: { project: FeaturedProject; lang: Locale }) {
  const t = translator(lang);
  return (
    <ProjectSection id="features" title={t("Key features")}>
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
            <h3><Check size={18} aria-hidden="true" /> {t("Working end to end")}</h3>
            <ul>{project.scope.implemented.map(item => <li key={item}>{item}</li>)}</ul>
          </div>
          <div>
            <h3><Info size={18} aria-hidden="true" /> {t("Interface only in this build")}</h3>
            <ul>{project.scope.interfaceOnly.map(item => <li key={item}>{item}</li>)}</ul>
          </div>
        </div>
      )}
    </ProjectSection>
  );
}

export function Stack({ project, lang }: { project: FeaturedProject; lang: Locale }) {
  const t = translator(lang);
  return (
    <ProjectSection id="stack" title={t("Technology stack")}>
      <dl className="stack-list">
        {project.stackGroups.map(group => (
          <div key={group.label}>
            <dt>{group.label}</dt>
            <dd>{group.items.map(item => <span key={item}><bdi>{item}</bdi></span>)}</dd>
          </div>
        ))}
      </dl>
    </ProjectSection>
  );
}

export function Highlights({ project, lang }: { project: FeaturedProject; lang: Locale }) {
  const t = translator(lang);
  return (
    <ProjectSection id="engineering" title={t("Engineering highlights")}>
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

export function Testing({ project, lang }: { project: FeaturedProject; lang: Locale }) {
  const t = translator(lang);
  const { summary, results } = project.testing;
  return (
    <ProjectSection id="testing" title={t("Testing and quality")}>
      {results && (
        <dl className="results">
          {results.map(result => (
            <div key={result.label}>
              <dt>{result.label}</dt>
              <dd dir="ltr">{result.value}</dd>
            </div>
          ))}
        </dl>
      )}
      <p className="section-text">{summary}</p>
    </ProjectSection>
  );
}

export function Repository({ project, lang }: { project: FeaturedProject; lang: Locale }) {
  const t = translator(lang);
  const url = repositoryUrl(project.repository);
  return (
    <ProjectSection id="repository" title={t("Repository")}>
      <div className="repository flex flex-wrap items-center gap-x-8 gap-y-5">
        <a className="button secondary" href={url} target="_blank" rel="noopener noreferrer">
          <GitHubIcon size={18} /> <bdi dir="ltr">hashimCS33/{project.repository}</bdi> <ArrowUpRight size={16} />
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

export function ProjectPager({ previous, next, lang }: { previous: FeaturedProject; next: FeaturedProject; lang: Locale }) {
  const t = translator(lang);
  return (
    <nav className="project-pager" aria-label={t("More projects")}>
      <Link href={localPath(lang, "/projects/" + previous.slug)} className="pager-link">
        <span><ArrowLeft size={16} aria-hidden="true" /> {t("Previous project")}</span>
        <strong>{previous.name}</strong>
      </Link>
      <Link href={localPath(lang) + "#projects"} className="pager-home">{t("All projects")}</Link>
      <Link href={localPath(lang, "/projects/" + next.slug)} className="pager-link next" data-product={next.slug}>
        <span>{t("Next project")} <ArrowRight size={16} aria-hidden="true" /></span>
        <strong>{next.name}</strong>
        <span>{next.category}</span>
      </Link>
    </nav>
  );
}
