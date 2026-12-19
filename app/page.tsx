import { ArrowDown, ArrowUpRight, Braces, Database, Layers, ShieldCheck, ListChecks, MapPin } from "lucide-react";
import { HeroArt } from "./hero-art";
import { Navigation } from "./navigation";
import { FeaturedProjects } from "./components/featured-projects";
import { Community } from "./components/community";
import { SiteFooter } from "./components/site-footer";
import { StackIllustration } from "./components/stack-illustration";
import { GitHubIcon } from "./common";
import { email, github } from "./content/site";

const skills = [
  { title: "Backend development", icon: Braces, tools: ["C#", "ASP.NET Core", "REST APIs"] },
  { title: "Data access", icon: Database, tools: ["SQL Server", "EF Core", "LINQ"] },
  { title: "Architecture", icon: Layers, tools: ["Clean Architecture", "CQRS", "Vertical Slice"] },
  { title: "Security", icon: ShieldCheck, tools: ["Identity", "JWT", "RBAC", "2FA"] },
  { title: "Reliability", icon: ListChecks, tools: ["Transactions", "Concurrency", "Automated testing"] },
];

function GitHubLink() {
  return (
    <a href={github} className="github-link" target="_blank" rel="noopener noreferrer">
      <GitHubIcon /> GitHub <ArrowUpRight size={16} />
    </a>
  );
}

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <Navigation />
      <main id="main">
        <section id="home" className="hero page-width">
          <div className="hero-copy">
            <div className="availability mono">
              <span><i className="status-dot" aria-hidden="true" />Available for work</span>
              <span><MapPin size={15} /> Najaf, Iraq</span>
            </div>
            <h1>Software <br />Developer<span>.</span></h1>
            <p className="intro">
              I’m <strong>Hashim</strong>, a .NET backend developer. I design APIs and databases, then build the web and mobile apps that use them.
            </p>
            <div className="actions">
              <a href="#projects" className="button primary">
                View projects <ArrowDown size={18} />
              </a>
              <GitHubLink />
            </div>
          </div>
          <StackIllustration />
        </section>
        <FeaturedProjects />
        <section id="expertise" className="page-width expertise">
          <h2>Technical<br /> expertise<span>.</span></h2>
          <dl>
            {skills.map(({ title, icon: Icon, tools }) => (
              <div key={title} className="skill">
                <dt><Icon size={21} strokeWidth={1.65} />{title}</dt>
                <dd>{tools.map(tool => <span key={tool}>{tool}</span>)}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section id="about" className="about">
          <div className="page-width about-inner">
            <div className="about-text">
              <h2>About me<span>.</span></h2>
              <p>I’m Hashim, a Software Developer and Computer Science graduate based in Najaf, Iraq.</p>
              <p>I’m drawn to the moments when two requests collide. A customer retries a sale after a timeout. Two members book the last spot in a class. Those are the situations I design for when I’m building an API, choosing transaction boundaries or writing a test.</p>
            </div>
            <HeroArt />
          </div>
        </section>
        <Community />
        <section id="contact" className="page-width contact" aria-labelledby="contact-title">
          <p className="mono"><i className="status-dot" aria-hidden="true" />Available for backend roles</p>
          <h2 id="contact-title">Get in touch<span>.</span></h2>
          <div className="contact-body">
            <a href={"mailto:" + email} className="contact-email">{email} <ArrowUpRight /></a>
            <GitHubLink />
          </div>
        </section>
      </main>
      <SiteFooter top="home" />
    </>
  );
}
