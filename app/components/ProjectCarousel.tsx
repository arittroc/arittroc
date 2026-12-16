"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import Carousel from "./react-bits/Carousel";

type ShowcaseProject = {
  id: string;
  title: string;
  category: string;
  image: string;
  liveUrl?: string;
  githubUrl?: string;
};

export default function ProjectCarousel({ projects }: { projects: ShowcaseProject[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = projects[activeIndex];

  if (!active) return null;

  return (
    <div className="portfolio-showcase">
      <Carousel
        items={projects.map((project, index) => (
          <div className="portfolio-slide" key={project.id}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={project.image} alt={`Screenshot of ${project.title}`} draggable={false}
              loading={index === 0 ? "eager" : "lazy"} fetchPriority={index === 0 ? "high" : "auto"}
              width={1200} height={675} />
          </div>
        ))}
        baseWidth="100%"
        aspectRatio={1.78}
        effect="slide"
        indicator="dots"
        arrows
        frame={false}
        autoplay={false}
        radius={14}
        peek={0}
        gap={18}
        loop={false}
        draggable
        theme="dark"
        className="portfolio-carousel"
        onChange={setActiveIndex}
      />
      <div className="portfolio-showcase-caption" aria-live="polite">
        <div><strong>{active.title}</strong><span>{active.category}</span></div>
        <a href={active.liveUrl ?? active.githubUrl} aria-label={`View ${active.title}`}>View project <ArrowUpRight size={15} aria-hidden="true" /></a>
      </div>
    </div>
  );
}
