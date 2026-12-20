import { translator } from "../i18n/messages";
import { alternates, type Locale } from "../i18n/locale";
import { home } from "../i18n/home";
import { ArrowDown, ArrowUpRight, Braces, Database, Layers, ShieldCheck, ListChecks, MapPin } from "lucide-react";
import { HeroArt } from "../hero-art";
import { Navigation } from "../navigation";
import { FeaturedProjects } from "../components/featured-projects";
import { Community } from "../components/community";
import { SiteFooter } from "../components/site-footer";
import { StackIllustration } from "../components/stack-illustration";
import { GitHubIcon } from "../common";
import { email, github } from "../content/site";

function skills(t: ReturnType<typeof translator>) {
  return [
    { title: "Backend development", icon: Braces, tools: ["C#", "ASP.NET Core", "REST APIs"] },
    { title: "Data access", icon: Database, tools: ["SQL Server", "EF Core", "LINQ"] },
    { title: "Architecture", icon: Layers, tools: ["Clean Architecture", "CQRS", "Vertical Slice"] },
    { title: "Security", icon: ShieldCheck, tools: ["Identity", "JWT", "RBAC", "2FA"] },
    { title: "Reliability", icon: ListChecks, tools: [t("Transactions"), t("Concurrency"), t("Automated testing")] },
  ] as const;
}

function GitHubLink() {
  return (
    <a href={github} className="github-link" target="_blank" rel="noopener noreferrer">
      <GitHubIcon /> GitHub <ArrowUpRight size={16} />
    </a>
  );
}

export async function generateMetadata({ params }: PageProps<"/[lang]">) {
  return { alternates: alternates((await params).lang as Locale) };
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const lang = (await params).lang as Locale;
  const t = translator(lang);
  const copy = home[lang];
  return (
    <>
      <a href="#main" className="skip-link">{t("Skip to content")}</a>
      <Navigation />
      <main id="main">
        <section id="home" className="hero page-width">
          <div className="hero-copy">
            <div className="availability mono">
              <span><i className="status-dot" aria-hidden="true" />{t("Available for work")}</span>
              <span><MapPin size={15} /> {t("Najaf, Iraq")}</span>
            </div>
            <h1>{copy.role[0]} <br />{copy.role[1]}<span>.</span></h1>
            <p className="intro">
              {copy.intro} <strong>{t("Hashim")}</strong>{copy.description}
            </p>
            <div className="actions">
              <a href="#projects" className="button primary">
                {t("View projects")} <ArrowDown size={18} />
              </a>
              <GitHubLink />
            </div>
          </div>
          <StackIllustration lang={lang} />
        </section>
        <FeaturedProjects lang={lang} />
        <section id="expertise" className="page-width expertise">
          <h2>{copy.expertise[0]} <br />{copy.expertise[1]}<span>.</span></h2>
          <dl>
            {skills(t).map(({ title, icon: Icon, tools }) => (
              <div key={title} className="skill">
                <dt><Icon size={21} strokeWidth={1.65} />{t(title)}</dt>
                <dd>{tools.map(tool => <span key={tool}><bdi>{tool}</bdi></span>)}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section id="about" className="about">
          <div className="page-width about-inner">
            <div className="about-text">
              <h2>{t("About me")}<span>.</span></h2>
              <p>{copy.about}</p>
              <p>{copy.approach}</p>
            </div>
            <HeroArt />
          </div>
        </section>
        <Community lang={lang} />
        <section id="contact" className="page-width contact" aria-labelledby="contact-title">
          <p className="mono"><i className="status-dot" aria-hidden="true" />{t("Available for backend roles")}</p>
          <h2 id="contact-title">{t("Get in touch")}<span>.</span></h2>
          <div className="contact-body">
            <a href={"mailto:" + email} className="contact-email"><bdi dir="ltr">{email}</bdi> <ArrowUpRight /></a>
            <GitHubLink />
          </div>
        </section>
      </main>
      <SiteFooter lang={lang} top="home" />
    </>
  );
}
