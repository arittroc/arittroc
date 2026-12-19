import {
  siReact, siNextdotjs, siTypescript, siJavascript, siHtml5, siCss, siTailwindcss,
  siThreedotjs, siGsap, siFramer, siWordpress, siNodedotjs, siExpress, siPython,
  siFastapi, siPydantic, siPostgresql, siMysql, siPrisma, siSupabase, siNeon,
  siDocker, siKubernetes, siK3s, siNginx, siTraefikproxy, siLinux, siUbuntu,
  siGit, siGithub, siGithubactions, siVercel, siCloudflare, siLangchain, siN8n,
  siGoogle, siScikitlearn, siNumpy, siPandas, siMlflow, siPrometheus, siGrafana,
} from "simple-icons";
import { LEGACY_TECH_LOGOS } from "@/lib/legacy-tech-logos";

// Technologies named in the portfolio, the user's GitHub profile, and project documentation.
const TECH_LOGOS = [
  { name: "React", path: siReact.path },
  { name: "Next.js", path: siNextdotjs.path },
  { name: "TypeScript", path: siTypescript.path },
  { name: "JavaScript", path: siJavascript.path },
  { name: "HTML5", path: siHtml5.path },
  { name: "CSS", path: siCss.path },
  { name: "Tailwind CSS", path: siTailwindcss.path },
  { name: "Three.js", path: siThreedotjs.path },
  { name: "React Three Fiber", path: siReact.path },
  { name: "GSAP", path: siGsap.path },
  { name: "Framer Motion", path: siFramer.path },
  { name: "WordPress", path: siWordpress.path },
  { name: "Node.js", path: siNodedotjs.path },
  { name: "Express", path: siExpress.path },
  { name: "Python", path: siPython.path },
  { name: "FastAPI", path: siFastapi.path },
  { name: "Pydantic", path: siPydantic.path },
  { name: "PostgreSQL", path: siPostgresql.path },
  { name: "MySQL", path: siMysql.path },
  LEGACY_TECH_LOGOS[1],
  { name: "Prisma", path: siPrisma.path },
  { name: "Supabase", path: siSupabase.path },
  { name: "Neon", path: siNeon.path },
  LEGACY_TECH_LOGOS[0],
  { name: "Docker", path: siDocker.path },
  { name: "Kubernetes", path: siKubernetes.path },
  { name: "K3s", path: siK3s.path },
  { name: "NGINX", path: siNginx.path },
  { name: "Traefik", path: siTraefikproxy.path },
  { name: "Linux", path: siLinux.path },
  { name: "Ubuntu", path: siUbuntu.path },
  { name: "Git", path: siGit.path },
  { name: "GitHub", path: siGithub.path },
  { name: "GitHub Actions", path: siGithubactions.path },
  { name: "Vercel", path: siVercel.path },
  { name: "Cloudflare", path: siCloudflare.path },
  { name: "LangChain", path: siLangchain.path },
  { name: "n8n", path: siN8n.path },
  { name: "Google Opal", path: siGoogle.path },
  { name: "scikit-learn", path: siScikitlearn.path },
  { name: "NumPy", path: siNumpy.path },
  { name: "Pandas", path: siPandas.path },
  { name: "MLflow", path: siMlflow.path },
  LEGACY_TECH_LOGOS[2],
  { name: "Prometheus", path: siPrometheus.path },
  { name: "Grafana", path: siGrafana.path },
];

function LogoGroup({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <ul className="marquee-group" aria-hidden={duplicate || undefined}>
      {TECH_LOGOS.map((logo) => (
        <li key={logo.name} className="marquee-item">
          <svg viewBox="0 0 24 24" className="tech-logo" aria-hidden="true" focusable="false">
            <path fill="currentColor" d={logo.path} />
          </svg>
          <span className="tech-logo-label">{logo.name}</span>
        </li>
      ))}
    </ul>
  );
}

export default function TechMarquee() {
  return (
    <section className="portfolio-tech-stack" aria-labelledby="tech-stack-title">
      <div className="portfolio-shell portfolio-tech-stack-header">
        <h2 id="tech-stack-title">Tech stack</h2>
        <label className="portfolio-tech-stack-pause">
          <input type="checkbox" />
          Pause
        </label>
      </div>
      <div className="marquee" tabIndex={0} aria-label="Technologies I work with">
        <div className="marquee-track">
          <LogoGroup />
          <LogoGroup duplicate />
        </div>
      </div>
    </section>
  );
}
