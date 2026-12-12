import { ArrowRight } from 'lucide-react';
import { IDENTITY } from '@/lib/content';

const SERVICES = [
  {
    title: 'One defined website fix',
    scope: 'A broken contact link, layout bug or another reproducible issue. We agree the exact correction and how to check it.',
    range: '₹2,000–6,000',
  },
  {
    title: 'A business launch page',
    scope: 'One responsive page with agreed content and an enquiry route, connected to your domain and SSL.',
    range: '₹6,000–15,000',
  },
  {
    title: 'Deploy and connect',
    scope: 'Get an existing app onto agreed hosting, connect the domain and SSL, and document the setup.',
    range: '₹3,000–10,000',
  },
];

export default function Services() {
  return (
    <div className="scroll-mt-28">
      <div className="max-w-2xl mb-10">
        <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-4">
          Start with one clear task.
        </h2>
        <p className="font-body text-lg text-muted-foreground leading-relaxed">
          These are scope-dependent INR ranges. I inspect the problem before
          quoting; price, access and timing are agreed before work starts.
          Hosting and other third-party costs are agreed separately.
        </p>
      </div>
      <div className="border-t border-foreground/10">
        {SERVICES.map((service) => (
          <div key={service.title} className="grid md:grid-cols-[1fr_1.5fr_auto] items-start gap-3 md:gap-8 py-7 border-b border-foreground/10">
            <h3 className="font-display text-xl font-semibold">{service.title}</h3>
            <p className="font-body text-sm text-muted-foreground leading-relaxed max-w-prose">{service.scope}</p>
            <p className="font-body font-semibold text-primary whitespace-nowrap">{service.range}</p>
          </div>
        ))}
      </div>
      <p className="font-body text-sm text-muted-foreground mt-6 mb-5">
        For studios: defined development tasks can also be scoped per project.
      </p>
      <a href={`mailto:${IDENTITY.email}?subject=Scope%20a%20web%20task`} className="inline-flex items-center gap-2 font-body font-semibold text-primary rounded-md focus-visible:outline-2 focus-visible:outline-offset-4">
        Send the URL and the task <ArrowRight className="w-4 h-4" aria-hidden="true" />
      </a>
    </div>
  );
}
