import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import PortfolioShell from "@/components/PortfolioShell";
import FadeContent from "@/components/react-bits/FadeContent";
import { PROJECTS } from "@/lib/content";
import "./works.css";

export const metadata: Metadata = {
  title: "Works | Arittro Chowdhury",
  description: "Explore the websites, web applications, and interactive experiences built by Arittro Chowdhury.",
};

const details = [
  {
    id: "atmospheric-altitude-ascent",
    image: "/projects/atmospheric-ascent.webp",
    build: "Scrolling takes the visitor up to Nathu La Pass. GSAP and Lenis synchronize the camera with the scroll position, while procedural weather and an on-screen HUD make the climb feel like a continuous journey.",
  },
  {
    id: "lusscibo",
    image: "/projects/lusscibo.webp",
    build: "Visitors can open the menu directly, find the restaurant, and tap to call for a reservation. The menu and location pages answer the main questions someone has before deciding to visit.",
  },
  {
    id: "brooco",
    image: "/projects/brooco.webp",
    build: "Customers can search the collection, preview a product, and assemble their enquiry before opening WhatsApp. The messages carry the selection into a conversation with the bakery.",
  },
  {
    id: "ledgerzero",
    image: "/projects/ledgerzero.webp",
    build: "The workflow moves from statement ingestion to matching bank transactions with ledger entries. Exceptions surface for review, and the audit trail records how the reconciliation was handled.",
  },
  {
    id: "consultancy",
    build: "The browser demo shows the visitor and operator sides of an appointment: opening a request, approving it, proposing a new time, and cancelling. It uses fictional records so the workflow can be explored safely.",
  },
  {
    id: "vera",
    build: "OCR starts by extracting text from complex documents. The retrieval layer looks up relevant passages for each question and passes the matching material to the language model.",
  },
  {
    id: "house-price-oracle",
    build: "The prediction API accepts localized property and market inputs. FastAPI serves the selected scikit-learn model, with the model registry tracking versions and Docker packaging the deployment.",
  },
  {
    id: "releasepilot",
    build: "The platform maps service dependencies to put alerts in context. Automated runbooks handle defined response steps, and on-call escalation sends incidents that need attention to the team.",
  },
];

const projects = details.flatMap((detail) => {
  const project = PROJECTS.find(({ id }) => id === detail.id);
  return project ? [{ ...project, ...detail }] : [];
});

export default function Works() {
  return (
    <PortfolioShell works>
      <div className="portfolio-shell portfolio-works">
        <FadeContent effect="mist" duration={1.8} ease="power2.out" stagger={0.1} threshold={0.1} initialOpacity={0.2} className="portfolio-works-heading">
          <h1>Works</h1>
          <p>Business websites, full-stack applications, and experiments in interactive web design.</p>
        </FadeContent>
        <nav className="portfolio-works-index" aria-label="Jump to a project">
          {projects.map(({ id, title }) => (
            <a href={`#${id}`} key={id}>{title} <ArrowDown size={14} aria-hidden="true" /></a>
          ))}
        </nav>

        {projects.map((project) => (
          <article className="portfolio-work-detail" id={project.id} key={project.id} aria-labelledby={`${project.id}-title`}>
            {"image" in project && project.image && (
              // Local, optimized screenshot of the project.
              // eslint-disable-next-line @next/next/no-img-element
              <img src={project.image} alt={`Screenshot of ${project.title}`} loading="lazy" decoding="async" width={1200} height={675} />
            )}
            <div className="portfolio-work-description">
              <h2 id={`${project.id}-title`}>{project.title}</h2>
              {project.context && <p className="portfolio-work-context">{project.context}</p>}
              <FadeContent effect="mist" duration={1.8} ease="power2.out" stagger={0.1} threshold={0.1} initialOpacity={0.25} className="portfolio-work-prose">
                <p>{project.summary}</p>
                <p>{project.build}</p>
              </FadeContent>
              <ul className="portfolio-stack" aria-label="Technology">
                {project.stack.map((technology) => <li key={technology}>{technology}</li>)}
              </ul>
              <div className="portfolio-project-links">
                {project.liveUrl && <a className="portfolio-detail-link" href={project.liveUrl}>View project <ArrowUpRight size={15} aria-hidden="true" /></a>}
                {project.githubUrl && <a className="portfolio-detail-link" href={project.githubUrl}>View source <ArrowUpRight size={15} aria-hidden="true" /></a>}
              </div>
            </div>
          </article>
        ))}

        <div className="portfolio-work-cta">
          <p>Have a project in mind?</p>
          <Link className="portfolio-button" href="/#contact">Request a quote <ArrowUpRight size={17} aria-hidden="true" /></Link>
        </div>
      </div>
    </PortfolioShell>
  );
}
