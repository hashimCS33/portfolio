import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { featuredProjects } from "../content/projects";
import { MoreProjects } from "./more-projects";
import { ProductArt } from "./product-art";
import { ProjectView } from "./project-view";

export function FeaturedProjects() {
  return (
    <section className="page-width projects" id="projects" aria-labelledby="projects-title">
      <ProjectView count={featuredProjects.length}>
        {featuredProjects.map((project, index) => (
          <article className="exhibit" key={project.slug} data-product={project.slug}>
            <div className="exhibit-text">
              <p className="exhibit-category mono">
                <span>{String(index + 1).padStart(2, "0")}</span>
                {project.platform === "mobile" ? "Mobile app & API" : "Web application"}
              </p>
              <h3>{project.name}</h3>
              <p className="pitch">{project.pitch}</p>
              <ul className="tags" aria-label="Main technologies">
                {project.stack.map(tech => <li key={tech}>{tech}</li>)}
              </ul>
              <p className="proof">{project.proof}</p>
              <Link href={"/projects/" + project.slug} className="exhibit-link" aria-label={"View case study for " + project.name}>
                <span>View case study</span><ArrowUpRight size={19} />
              </Link>
            </div>
            <ProductArt project={project} />
          </article>
        ))}
      </ProjectView>
      <MoreProjects />
    </section>
  );
}
