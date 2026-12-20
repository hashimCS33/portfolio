import { translator } from "../i18n/messages";
import { localPath, type Locale } from "../i18n/locale";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { home } from "../i18n/home";
import { projectsFor } from "../content/projects";
import { MoreProjects } from "./more-projects";
import { ProductArt } from "./product-art";
import { ProjectView } from "./project-view";

export function FeaturedProjects({ lang }: { lang: Locale }) {
  const t = translator(lang);
  const featuredProjects = projectsFor(lang);
  return (
    <section className="page-width projects" id="projects" aria-labelledby="projects-title">
      <ProjectView count={featuredProjects.length}>
        {featuredProjects.map((project, index) => (
          <article className="exhibit" key={project.slug} data-product={project.slug}>
            <div className="exhibit-text">
              <p className="exhibit-category mono">
                <span>{String(index + 1).padStart(2, "0")}</span>
                {t(project.platform === "mobile" ? "Mobile app & API" : "Web application")}
              </p>
              <h3>{project.name}</h3>
              <p className="pitch">{project.pitch}</p>
              <ul className="tags" aria-label={t("Main technologies")}>
                {project.stack.map(tech => <li key={tech}><bdi dir="ltr">{tech}</bdi></li>)}
              </ul>
              <p className="proof">{project.proof}</p>
              <Link href={localPath(lang, "/projects/" + project.slug)} className="exhibit-link" aria-label={t("View case study for") + " " + project.name}>
                <span>{t("View case study")}</span><ArrowUpRight size={19} />
              </Link>
            </div>
            <ProductArt project={project} />
          </article>
        ))}
      </ProjectView>
      <MoreProjects school={home[lang].school} />
    </section>
  );
}
