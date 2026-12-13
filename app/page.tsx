import { ArrowDown, ArrowUpRight, ArrowUp, Braces, Database, Layers, ShieldCheck, ListChecks, MapPin } from "lucide-react";
import { HeroArt } from "./hero-art";
import { Navigation } from "./navigation";
import { Projects } from "./projects";
import { GitHubIcon } from "./common";
import { email, github } from "./work";

const skills = [
  { title: "Backend development", icon: Braces, tools: ["C#", "ASP.NET Core", "REST APIs"] },
  { title: "Data access", icon: Database, tools: ["SQL Server", "EF Core", "LINQ"] },
  { title: "Architecture", icon: Layers, tools: ["Clean Architecture", "CQRS", "Vertical Slice"] },
  { title: "Security", icon: ShieldCheck, tools: ["Identity", "JWT", "RBAC", "2FA"] },
  { title: "Reliability", icon: ListChecks, tools: ["Transactions", "Concurrency", "Automated testing"] },
];

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <Navigation />
      <main id="main" className="page-width">
        <section id="home" className="hero">
          <div className="hero-copy">
            <div className="availability flex items-center gap-3">
              <span className="status-dot" />Available for work
            </div>
            <h1>Hashim<span>.</span></h1>
            <p className="role">.NET Backend Developer</p>
            <p className="intro">
              <span>Computer Science graduate based in Najaf, Iraq.</span> I build secure APIs and reliable backend systems with C# and ASP.NET Core.
            </p>
            <div className="actions flex flex-wrap items-center gap-4">
              <a href="#projects" className="button primary">
                View projects <ArrowDown size={19} />
              </a>
              <a href={github} className="button secondary" target="_blank" rel="noopener noreferrer">
                <GitHubIcon /> GitHub <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
          <HeroArt />
        </section>
        <Projects />
        <section id="expertise" className="section expertise">
          <h2>Technical expertise</h2>
          <dl>
            {skills.map(({ title, icon: Icon, tools }) => (
              <div key={title} className="skill">
                <dt className="flex items-center gap-4"><Icon size={24} strokeWidth={1.5} />{title}</dt>
                <dd className="flex flex-wrap">
                  {tools.map(tool => <span key={tool}>{tool}</span>)}
                </dd>
              </div>
            ))}
          </dl>
        </section>
        <section id="about" className="section about">
          <div>
            <h2>About me</h2>
            <p className="location flex items-center gap-2"><MapPin size={16} /> Najaf, Iraq</p>
          </div>
          <div className="about-text">
            <p>I’m Hashim, a Computer Science graduate and .NET backend developer.</p>
            <p>I’m drawn to the moments when two requests collide. A customer retries a sale after a timeout. Two members book the last spot in a class. Those are the situations I design for when I’m building an API, choosing transaction boundaries or writing a test.</p>
          </div>
        </section>
        <section id="contact" className="section contact">
          <h2>Get in touch<span>.</span></h2>
          <a href={"mailto:" + email} className="inline-flex items-center gap-3">{email} <ArrowUpRight /></a>
        </section>
      </main>
      <footer className="page-width flex items-center justify-between">
        <span>© {new Date().getFullYear()} Hashim</span>
        <div className="flex items-center gap-6">
          <a href={github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2"><GitHubIcon size={17} />GitHub</a>
          <a className="icon-button" href="#home" aria-label="Back to top"><ArrowUp size={17} /></a>
        </div>
      </footer>
    </>
  );
}
