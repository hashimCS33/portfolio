import { alternates, localPath, type Locale } from "../../../i18n/locale";
import { translator } from "../../../i18n/messages";
import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowDown, ArrowLeft, ArrowUpRight, Expand } from "lucide-react";
import { GitHubIcon } from "../../../common";
import { GalleryProvider, ScreenshotButton, type GalleryItem } from "../../../components/gallery/gallery-provider";
import { ScreenshotGroups } from "../../../components/gallery/screenshot-groups";
import {
  Features, Highlights, Overview, ProjectPager, ProjectSection, Repository, Stack, Testing,
} from "../../../components/project/project-sections";
import { SectionIndex } from "../../../components/project/section-index";
import { ProductArt } from "../../../components/product-art";
import { SiteFooter } from "../../../components/site-footer";
import { featuredProjects, getAdjacentProjects, getProject } from "../../../content/projects";
import { repositoryUrl } from "../../../content/site";
import type { FeaturedProject } from "../../../content/types";
import { Navigation } from "../../../navigation";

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
] as const;

const platforms: Record<FeaturedProject["platform"], "Web application" | "Mobile app with a REST API"> = {
  web: "Web application",
  mobile: "Mobile app with a REST API",
};

export function generateStaticParams() {
  return featuredProjects.map(project => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/projects/[slug]">): Promise<Metadata> {
  const { lang: locale, slug } = await params;
  const lang = locale as Locale;
  const project = getProject(slug, lang);
  if (!project) return {};
  const title = `${project.name}: ${project.category}`;
  return {
    title,
    description: project.summary,
    alternates: alternates(lang, "/projects/" + project.slug),
    openGraph: {
      title,
      description: project.summary,
      type: "article",
      locale: lang === "ar" ? "ar_IQ" : "en_US",
      images: [{ url: project.cover.src, width: project.cover.width, height: project.cover.height, alt: project.cover.alt }],
    },
  };
}

export default async function ProjectPage({ params }: PageProps<"/[lang]/projects/[slug]">) {
  const { lang: locale, slug } = await params;
  const lang = locale as Locale;
  const project = getProject(slug, lang);
  if (!project) notFound();

  const t = translator(lang);
  const { previous, next } = getAdjacentProjects(slug, lang);
  const items: GalleryItem[] = [
    { shot: project.cover, group: t("Overview") },
    ...project.gallery.flatMap(group => group.shots.map(shot => ({ shot, group: group.title }))),
  ];
  const number = featuredProjects.findIndex(item => item.slug === slug) + 1;

  return (
    <>
      <a href="#main" className="skip-link">{t("Skip to content")}</a>
      <Navigation current="Projects" />
      <main
        id="main"
        className="page-width project-page"
        data-product={project.slug}
        style={{ "--accent": project.accent } as CSSProperties}
      >
        <header className="project-hero">
          <div className="project-intro">
            <Link href={localPath(lang) + "#projects"} className="back-link"><ArrowLeft size={16} /> {t("All projects")}</Link>
            <span className="mono">{t("Case study")} {String(number).padStart(2, "0")}</span>
          </div>
          <div className="project-heading">
            <h1>{project.name}</h1>
            <div>
              <p className="project-summary">{project.summary}</p>
              <div className="project-actions">
                <a className="button primary" href={repositoryUrl(project.repository)} target="_blank" rel="noopener noreferrer">
                  <GitHubIcon size={18} /> {t("View repository")} <ArrowUpRight size={16} />
                </a>
                <a className="text-link" href="#showcase">{lang === "ar" ? `تصفّح ${items.length} ${items.length > 10 ? "شاشة" : "شاشات"}` : `Browse ${items.length} screens`} <ArrowDown size={16} /></a>
              </div>
            </div>
          </div>
        </header>

        <GalleryProvider items={items} label={lang === "ar" ? "لقطات شاشة " + project.name : project.name + " screenshots"}>
          <ScreenshotButton className="project-cover" index={0} caption={project.cover.caption}>
            <ProductArt project={project} expanded />
            <span className="expand-hint"><Expand size={16} /> {t("Open gallery")}</span>
          </ScreenshotButton>
          <dl className="project-facts">
            <div><dt>{t("Type")}</dt><dd>{project.category}</dd></div>
            <div><dt>{t("Platform")}</dt><dd>{t(platforms[project.platform])}</dd></div>
            <div><dt>{t("Built with")}</dt><dd><bdi dir="ltr">{project.stack.join(", ")}</bdi></dd></div>
            <div><dt>{t("Status")}</dt><dd>{t("Personal project, run locally")}</dd></div>
          </dl>
          <div className="project-body">
            <SectionIndex sections={sections.map(({ id, label }) => ({ id, label: t(label) }))} />
            <div className="project-content">
              <Overview lang={lang} project={project} />
              <ProjectSection id="showcase" title={t("Product tour")}>
                <ScreenshotGroups items={items} platform={project.platform} />
              </ProjectSection>
              <Features lang={lang} project={project} />
              <Stack lang={lang} project={project} />
              <Highlights lang={lang} project={project} />
              <Testing lang={lang} project={project} />
              <Repository lang={lang} project={project} />
            </div>
          </div>
        </GalleryProvider>

        <ProjectPager lang={lang} previous={previous} next={next} />
      </main>
      <SiteFooter lang={lang} top="main" />
    </>
  );
}
