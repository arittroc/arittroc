/**
 * Central content layer.
 *
 * Every shape here mirrors the relational schema planned for Supabase
 * (`projects`, `experience`, `blog_posts` tables), so swapping this file
 * for live queries — or letting an n8n/agent pipeline POST rows in — is a
 * drop-in change, not a refactor.
 */

/* ── Identity ─────────────────────────────────────────────────── */

export const IDENTITY = {
  name: 'Arittro C.',
  brand: 'arittro',
  brandSuffix: '.c',
  tagline: 'Freelance Web Developer',
  email: 'work.arittroc@gmail.com',
  github: 'https://github.com/arittroc',
  linkedin: 'https://www.linkedin.com/in/arittroc',
} as const;

/* ── Projects ─────────────────────────────────────────────────── */

export interface Project {
  id: string;
  title: string;
  summary: string;
  /** framework / infra badges shown on the card */
  stack: string[];
  /** omit while a project has no public repo/domain yet — ProjectsGrid hides the icon instead of rendering a broken link */
  githubUrl?: string;
  liveUrl?: string;
  /** lucide icon key, resolved inside ProjectsGrid */
  icon: 'radar' | 'scale' | 'home' | 'scan' | 'mountain';
  featured?: boolean;
  context?: string;
}

export const PROJECTS: Project[] = [
  {
    id: 'brooco',
    title: 'Brooco',
    context: 'Business-site demonstration',
    summary: 'Bakery website with a searchable collection, product previews and an enquiry drawer that hands the selection to WhatsApp. The site does not process payments or confirm orders.',
    stack: ['Next.js', 'TypeScript', 'CSS'],
    githubUrl: 'https://github.com/arittroc/Brooco',
    liveUrl: 'https://arittroc-brooco.vercel.app/',
    icon: 'home',
  },
  {
    id: 'lusscibo',
    title: 'Lusscibo',
    context: 'Business-site demonstration',
    summary: 'Restaurant website with a dedicated menu viewer, location information and phone reservation links. The reservation action opens a phone call.',
    stack: ['Next.js', 'TypeScript', 'CSS'],
    githubUrl: 'https://github.com/arittroc/Lusscibo',
    liveUrl: 'https://arittroc-lusscibo.vercel.app/',
    icon: 'home',
  },
  {
    id: 'consultancy',
    title: 'Consultancy website',
    context: 'Profile and appointment-flow demonstration',
    summary: 'Professional profile and appointment workflow with a fictional browser preview for requests, approval, rescheduling and cancellation. Live integrations require configuration.',
    stack: ['Next.js', 'TypeScript', 'Supabase'],
    githubUrl: 'https://github.com/arittroc/llb_consultancy',
    icon: 'scale',
  },
  {
    id: 'ledgerzero',
    title: 'LedgerZero',
    summary:
      'B2B SaaS system for automated bank reconciliation pipelines — ingests statements, matches ledger entries, and flags exceptions with full audit trails.',
    stack: ['Next.js', 'Prisma', 'PostgreSQL'],
    githubUrl: 'https://github.com/arittroc/LedgerZero',
    liveUrl: 'https://ledger-zero.vercel.app/',
    icon: 'scale',
  },
  {
    id: 'vera',
    title: 'Vera',
    summary:
      'An advanced Retrieval-Augmented Generation (RAG) system utilizing Optical Character Recognition (OCR) to extract, process, and query complex document data.',
    stack: ['Python', 'OCR', 'RAG', 'LLMs', 'Vector DB'],
    githubUrl: 'https://github.com/arittroc/vera',
    // liveUrl intentionally omitted — not yet deployed
    icon: 'scan',
  },
  {
    id: 'atmospheric-altitude-ascent',
    title: 'Atmospheric Altitude Ascent',
    summary:
      'A scroll-driven WebGL 3D experience simulating the ascent to Nathu La Pass. Features a synchronized GSAP/Lenis camera rig, dynamic procedural weather systems, and a custom glassmorphic HUD.',
    stack: ['React Three Fiber', 'Three.js', 'GSAP', 'Tailwind'],
    githubUrl: 'https://github.com/arittroc/-Atmospheric-Altitude-Ascent',
    liveUrl: 'https://minus-eight.pages.dev/',
    icon: 'mountain',
  },
  {
    id: 'house-price-oracle',
    title: 'House Price Oracle',
    summary:
      'Real estate prediction application powered by a FastAPI deployment — localized market features feed a versioned model registry behind a clean REST edge.',
    stack: ['Python', 'FastAPI', 'scikit-learn', 'Docker'],
    githubUrl: 'https://github.com/arittroc/end-to-end-mlops-pipeline',
    liveUrl: 'https://oracle.arittro.dev',
    icon: 'home',
  },
  {
    id: 'releasepilot',
    title: 'ReleasePilot',
    summary:
      'Cloud-native incident response platform monitoring infrastructure health — automated runbooks, on-call escalation, and real-time service topology.',
    stack: ['Node.js', 'Kubernetes', 'React'],
    githubUrl: 'https://github.com/arittroc/release-pilot',
    liveUrl: 'https://releasepilot.dev',
    icon: 'radar',
    featured: true,
  },
];

/* ── Experience (bento) ───────────────────────────────────────── */

export interface ExpertiseArea {
  id: string;
  title: string;
  description: string;
  icon: 'cloud' | 'server' | 'database' | 'workflow';
  points: string[];
}

export const EXPERTISE: ExpertiseArea[] = [
  {
    id: 'cloud',
    title: 'Cloud Setups',
    description:
      'Cloud setup, deployment configuration and checks for the agreed hosting environment.',
    icon: 'cloud',
    points: ['CI/CD pipelines', 'Blue-green deploys', 'Cost-aware scaling'],
  },
  {
    id: 'homelab',
    title: 'Home-Server Management',
    description:
      'Self-hosted project environments for deployment and server-management practice.',
    icon: 'server',
    points: ['k3s clusters', 'NGINX reverse proxies', 'Uptime monitoring'],
  },
  {
    id: 'data',
    title: 'Data Normalization',
    description:
      'Relational schemas, migrations and query design for web applications.',
    icon: 'database',
    points: ['Schema design', 'Migration pipelines', 'Query optimization'],
  },
  {
    id: 'ai',
    title: 'AI Logic Gates',
    description:
      'Application workflows that combine API integrations and explicit decision rules.',
    icon: 'workflow',
    points: ['Agentic workflows', 'n8n orchestration', 'LLM routing & evals'],
  },
];

export interface Milestone {
  step: string;
  label: string;
}

export const MILESTONES: Milestone[] = [
  { step: 'Scope', label: 'Agree the task, price and acceptance checks' },
  { step: 'Build', label: 'Work within the agreed scope' },
  { step: 'Check', label: 'Review the result against those checks' },
  { step: 'Handover', label: 'Document changes and access' },
];

/* ── Blog ─────────────────────────────────────────────────────── */

/**
 * Mirrors the `blog_posts` table row shape 1:1. Backend agents POST this
 * exact payload to the ingest endpoint; the feed renders whatever lands.
 */
export interface BlogPost {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  tags: string[];
  published_at: string; // ISO 8601, as stored in Postgres
  reading_minutes: number;
  source: 'human' | 'agent';
}

export const SEED_POSTS: BlogPost[] = [
  {
    id: 1,
    slug: 'incident-response-toil',
    title: 'Killing Incident-Response Toil with Runbook Automation',
    excerpt:
      'How ReleasePilot turned 2 a.m. pages into self-healing workflows — and the escalation logic that decides when a human still gets woken up.',
    tags: ['SRE', 'Kubernetes', 'Automation'],
    published_at: '2026-06-28T09:00:00Z',
    reading_minutes: 7,
    source: 'human',
  },
  {
    id: 2,
    slug: 'bank-reconciliation-pipelines',
    title: 'Designing Reconciliation Pipelines That Auditors Trust',
    excerpt:
      'Idempotent ingestion, deterministic matching, and the exception queue pattern behind LedgerZero — a schema walkthrough.',
    tags: ['PostgreSQL', 'Fintech', 'Data'],
    published_at: '2026-05-14T09:00:00Z',
    reading_minutes: 9,
    source: 'human',
  },
  {
    id: 3,
    slug: 'ai-digest-pipeline',
    title: 'This Blog Posts Itself: An Agent-to-API Content Pipeline',
    excerpt:
      'The n8n + LLM digest workflow that compiles weekly tech briefs and publishes them straight into this feed over a single POST endpoint.',
    tags: ['AI Agents', 'n8n', 'Next.js'],
    published_at: '2026-04-02T09:00:00Z',
    reading_minutes: 6,
    source: 'agent',
  },
];

/**
 * Server-side data access seam for the blog feed (called from the
 * BlogFeed Server Component). Point BLOG_API_URL at the ingest API —
 * or replace the body with a direct Supabase query — and the component
 * consuming it never changes.
 */
export async function getPosts(): Promise<BlogPost[]> {
  const endpoint = process.env.BLOG_API_URL;
  if (endpoint) {
    try {
      const res = await fetch(endpoint, { next: { revalidate: 300 } });
      if (res.ok) return (await res.json()) as BlogPost[];
    } catch {
      /* fall through to seed content */
    }
  }
  // Seed entries are layout examples, not published articles.
  return [];
}

/* ── Demo form ────────────────────────────────────────────────── */

export const SERVICE_TYPES = [
  'SaaS MVP Build',
  'Cloud Infrastructure & DevOps',
  'AI Automation & Agents',
  'Data Engineering',
  'Something Else',
] as const;

export interface DemoRequest {
  name: string;
  email: string;
  serviceType: (typeof SERVICE_TYPES)[number] | '';
  message: string;
}
