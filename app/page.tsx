import { ArrowDown, ArrowUpRight } from "lucide-react";
import BlogFeed from "@/components/BlogFeed";
import PortfolioMotion from "@/components/PortfolioMotion";
import ProjectCarousel from "@/components/ProjectCarousel";
import QuoteForm from "@/components/QuoteForm";
import { IDENTITY, PROJECTS } from "@/lib/content";
import "./portfolio.css";

const ascentId = "atmospheric-altitude-ascent";

const featured = [
  { id: ascentId, image: "/projects/atmospheric-ascent.webp", category: "Interactive WebGL experience" },
  { id: "lusscibo", image: "/projects/lusscibo.webp", category: "Restaurant website" },
  { id: "brooco", image: "/projects/brooco.webp", category: "Bakery website" },
  { id: "ledgerzero", image: "/projects/ledgerzero.webp", category: "Finance application" },
];

const selectedWork = [...PROJECTS];
const ascentIndex = selectedWork.findIndex(({ id }) => id === ascentId);
if (ascentIndex > 1) {
  const [ascent] = selectedWork.splice(ascentIndex, 1);
  selectedWork.splice(1, 0, ascent);
}

export default function Home() {
  const projects = featured.flatMap((entry) => {
    const project = PROJECTS.find(({ id }) => id === entry.id);
    return project ? [{ ...project, ...entry }] : [];
  });

  return (
    <div className="portfolio">
      <PortfolioMotion />
      <a className="portfolio-skip" href="#main">Skip to content</a>
      <header className="portfolio-header">
        <div className="portfolio-shell portfolio-nav">
          <a className="portfolio-mark" href="#top" aria-label="Arittro, home">arittro<span>.c</span></a>
          <nav aria-label="Portfolio">
            <a href="#projects">Work</a>
            <a href="#experience">About</a>
            <a href="#contact" className="portfolio-nav-cta">Contact <ArrowUpRight size={15} aria-hidden="true" /></a>
          </nav>
        </div>
      </header>
      <main id="main">
        <section id="top" className="portfolio-stage portfolio-dark" aria-labelledby="portfolio-title">
          <div className="portfolio-shell portfolio-stage-layout">
            <div className="portfolio-intro">
              <p className="portfolio-role">Independent web developer</p>
              <h1 id="portfolio-title">Arittro<br />{" "}Chowdhury<span>.</span></h1>
              <p>I build business websites and full-stack applications, from the first screen to deployment.</p>
              <a className="portfolio-stage-link" href="#projects">Explore selected work <ArrowDown size={17} aria-hidden="true" /></a>
            </div>
            <ProjectCarousel projects={projects} />
          </div>
        </section>

        <section id="projects" className="portfolio-shell portfolio-section" aria-labelledby="work-title">
          <div className="portfolio-heading">
            <h2 id="work-title">Selected Work</h2>
            <p>Business websites, web apps and infrastructure projects.</p>
          </div>
          <div className="portfolio-work-grid">
            {selectedWork.map((project) => {
              const cover = featured.find(({ id }) => id === project.id);
              return (
                <article key={project.id} className={cover ? "portfolio-project portfolio-project-featured" : "portfolio-project"}>
                  {cover && (
                    // Local, optimized screenshots of the linked project.
                    // eslint-disable-next-line @next/next/no-img-element
                    <img className="portfolio-project-image" src={cover.image} alt={`Screenshot of ${project.title}`} loading="lazy" width={1200} height={675} />
                  )}
                  <div className="portfolio-project-body">
                    <h3>{project.title}</h3>
                    {project.context && <p className="portfolio-project-context">{project.context}</p>}
                    <p>{project.summary}</p>
                    <ul className="portfolio-stack" aria-label="Technology">
                      {project.stack.map((tech) => <li key={tech}>{tech}</li>)}
                    </ul>
                    <div className="portfolio-project-links">
                      {project.liveUrl && <a href={project.liveUrl}>View project <ArrowUpRight size={15} aria-hidden="true" /></a>}
                      {project.githubUrl && <a href={project.githubUrl}>Source <ArrowUpRight size={15} aria-hidden="true" /></a>}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
          <div id="services" className="portfolio-work-cta">
            <p>Have a website, app or deployment in mind?</p>
            <a className="portfolio-button" href="#contact">Request a custom quote <ArrowUpRight size={17} aria-hidden="true" /></a>
          </div>
        </section>

        <section id="experience" className="portfolio-dark portfolio-about" aria-labelledby="about-title">
          <div className="portfolio-shell portfolio-about-inner">
            <h2 id="about-title">How I work</h2>
            <div>
              <p>I’m a freelance developer based in Kolkata. I work across the interface, backend and hosting, so you can bring me a defined fix or a project that needs to go live.</p>
              <ol>
                <li><strong>Scope</strong><span>Agree on the task and how we’ll check it.</span></li>
                <li><strong>Build</strong><span>Share progress while the work takes shape.</span></li>
                <li><strong>Handover</strong><span>Review the result and document what changed.</span></li>
              </ol>
            </div>
          </div>
        </section>
        <div id="blog" className="portfolio-shell"><BlogFeed /></div>
        <section id="contact" className="portfolio-contact" aria-labelledby="contact-title">
          <div className="portfolio-shell portfolio-contact-inner">
            <div>
              <h2 id="contact-title">Let’s work together.</h2>
              <p>Tell me what you want to build or fix. Include the existing website if there is one.</p>
              <a href={`mailto:${IDENTITY.email}`}>{IDENTITY.email} <ArrowUpRight size={15} aria-hidden="true" /></a>
            </div>
            <QuoteForm hasWebhook={Boolean(process.env.NEXT_PUBLIC_DEMO_WEBHOOK_URL)} />
          </div>
        </section>
      </main>
      <footer className="portfolio-dark">
        <div className="portfolio-shell portfolio-footer">
          <a className="portfolio-mark" href="#top">arittro<span>.c</span></a>
          <div><a href={IDENTITY.github}>GitHub</a><a href={IDENTITY.linkedin}>LinkedIn</a></div>
        </div>
      </footer>
    </div>
  );
}
