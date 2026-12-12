import { Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { IDENTITY } from '@/lib/content';

export default function Footer() {
  return (
    <footer id="contact" className="mt-12 border-t border-foreground/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="font-display text-3xl font-bold tracking-tight mb-4">Tell me what needs to work.</h2>
          <p className="font-body text-muted-foreground max-w-prose mb-5">
            Share the URL, the task and any deadline. I&apos;ll review the scope
            before we agree a fixed quote and start date.
          </p>
          <a href={`mailto:${IDENTITY.email}?subject=Website%20project`} className="font-body inline-flex items-center gap-2 text-primary font-semibold break-all rounded-md focus-visible:outline-2 focus-visible:outline-offset-4">
            <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />{IDENTITY.email}
          </a>
        </div>
        <div className="flex flex-col md:items-end gap-5">
          <p className="font-body text-muted-foreground">Arittro · Freelance web developer · Kolkata, India</p>
          <div className="flex gap-3">
            <a href={IDENTITY.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="w-10 h-10 glass-panel rounded-full flex items-center justify-center text-primary"><LinkedinIcon className="w-4 h-4" /></a>
            <a href={IDENTITY.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="w-10 h-10 glass-panel rounded-full flex items-center justify-center text-primary"><GithubIcon className="w-4 h-4" /></a>
          </div>
          <p className="font-body text-sm text-muted-foreground">© {new Date().getFullYear()} {IDENTITY.name}</p>
        </div>
      </div>
    </footer>
  );
}
