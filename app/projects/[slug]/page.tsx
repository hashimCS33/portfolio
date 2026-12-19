import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowDown, ArrowLeft, ArrowUpRight, Expand } from "lucide-react";
import { GitHubIcon } from "../../common";
import { GalleryProvider, ScreenshotButton, type GalleryItem } from "../../components/gallery/gallery-provider";
import { ScreenshotGroups } from "../../components/gallery/screenshot-groups";
import {
  Features, Highlights, Overview, ProjectPager, ProjectSection, Repository, Stack, Testing,
} from "../../components/project/project-sections";
import { SectionIndex } from "../../components/project/section-index";
import { ProductArt } from "../../components/product-art";
import { SiteFooter } from "../../components/site-footer";
import { featuredProjects, getAdjacentProjects, getProject } from "../../content/projects";
import { repositoryUrl } from "../../content/site";
import type { FeaturedProject } from "../../content/types";
import { Navigation } from "../../navigation";

// Only the featured projects have pages; any other slug is a 404.
export const dynamicParams = false;

const sections = [
  { id: "overview", label: "Overview" },
  { id: "showcase", label: "Screens" },
  { id: "features", label: "Features" },
  { id: "stack", label: "Stack" },
  { id: "engineering", label: "Engineering" },
  { id: "testing", label: "Testing" },
  { id: "repository", label: "Repository" },
];

const platforms: Record<FeaturedProject["platform"], string> = {
  web: "Web application",
  mobile: "Mobile app with a REST API",
};

export function generateStaticParams() {
  return featuredProjects.map(project => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  const title = `${project.name}: ${project.category}`;
  return {
    title,
    description: project.summary,
    alternates: { canonical: "/projects/" + project.slug },
    openGraph: {
      title,
      description: project.summary,
      type: "article",
      images: [{ url: project.cover.src, width: project.cover.width, height: project.cover.height, alt: project.cover.alt }],
    },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  const { previous, next } = getAdjacentProjects(project.slug);
  const items: GalleryItem[] = [
    { shot: project.cover, group: "Overview" },
    ...project.gallery.flatMap(group => group.shots.map(shot => ({ shot, group: group.title }))),
  ];
  const number = featuredProjects.indexOf(project) + 1;

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <Navigation current="Projects" />
      <main
        id="main"
        className="page-width project-page"
        data-product={project.slug}
        style={{ "--accent": project.accent } as CSSProperties}
      >
        <header className="project-hero">
          <div className="project-intro">
            <Link href="/#projects" className="back-link"><ArrowLeft size={16} /> All projects</Link>
            <span className="mono">Case study {String(number).padStart(2, "0")}</span>
          </div>
          <div className="project-heading">
            <h1>{project.name}</h1>
            <div>
              <p className="project-summary">{project.summary}</p>
              <div className="project-actions">
                <a className="button primary" href={repositoryUrl(project.repository)} target="_blank" rel="noopener noreferrer">
                  <GitHubIcon size={18} /> View repository <ArrowUpRight size={16} />
                </a>
                <a className="text-link" href="#showcase">Browse {items.length} screens <ArrowDown size={16} /></a>
              </div>
            </div>
          </div>
        </header>

        <GalleryProvider items={items} label={project.name + " screenshots"}>
          <ScreenshotButton className="project-cover" index={0} caption={project.cover.caption}>
            <ProductArt project={project} expanded />
            <span className="expand-hint"><Expand size={16} /> Open gallery</span>
          </ScreenshotButton>
          <dl className="project-facts">
            <div><dt>Type</dt><dd>{project.category}</dd></div>
            <div><dt>Platform</dt><dd>{platforms[project.platform]}</dd></div>
            <div><dt>Built with</dt><dd>{project.stack.join(", ")}</dd></div>
            <div><dt>Status</dt><dd>Personal project, run locally</dd></div>
          </dl>
          <div className="project-body">
            <SectionIndex sections={sections} />
            <div className="project-content">
              <Overview project={project} />
              <ProjectSection id="showcase" title="Product tour">
                <ScreenshotGroups items={items} platform={project.platform} />
              </ProjectSection>
              <Features project={project} />
              <Stack project={project} />
              <Highlights project={project} />
              <Testing project={project} />
              <Repository project={project} />
            </div>
          </div>
        </GalleryProvider>

        <ProjectPager previous={previous} next={next} />
      </main>
      <SiteFooter top="main" />
    </>
  );
}
