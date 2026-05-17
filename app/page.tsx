"use client";

import { usePortfolio } from "@/context/PortfolioContext";
import Link from "next/link";
import { ProjectGrid } from "@/components/portfolio/ProjectGrid";
import { TimelineNode } from "@/components/about/TimelineNode";

export default function Home() {
  const { state } = usePortfolio();
  const { profile, projects, timeline } = state.data;
  const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);
  const latestTimeline = timeline.slice(0, 2);

  return (
    <div className="max-w-6xl mx-auto px-6">
      <section className="py-20 md:py-32">
        <p className="text-small font-semibold text-brand-accent mb-4 tracking-wide uppercase">
          {profile.role}
        </p>
        <h1 className="text-h1 md:text-6xl font-bold tracking-tight text-text-primary leading-tight max-w-3xl">
          {profile.tagline}
        </h1>
        <p className="mt-6 text-lg text-text-secondary leading-relaxed max-w-2xl">
          {profile.bio}
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="/projects"
            className="inline-flex items-center justify-center px-6 py-3 rounded-button bg-brand-accent text-white font-medium text-sm hover:bg-brand-accent-hover transition-colors"
          >
            View Projects
          </Link>
          <Link
            href="/about"
            className="inline-flex items-center justify-center px-6 py-3 rounded-button border border-border-subtle text-text-primary font-medium text-sm hover:bg-surface-card transition-colors"
          >
            About Me
          </Link>
        </div>
      </section>

      <section className="py-16 border-t border-border-subtle">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-h2 font-semibold text-text-primary tracking-tight">
            Featured Work
          </h2>
          <Link href="/projects" className="text-sm font-medium text-brand-accent hover:text-brand-accent-hover transition-colors">
            View all &rarr;
          </Link>
        </div>
        <ProjectGrid projects={featuredProjects} />
      </section>

      <section className="py-16 border-t border-border-subtle">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-h2 font-semibold text-text-primary tracking-tight">
            Experience
          </h2>
          <Link href="/about" className="text-sm font-medium text-brand-accent hover:text-brand-accent-hover transition-colors">
            Full timeline &rarr;
          </Link>
        </div>
        <div className="max-w-2xl">
          {latestTimeline.map((item, i) => (
            <TimelineNode key={item.year} item={item} isLast={i === latestTimeline.length - 1} />
          ))}
        </div>
      </section>
    </div>
  );
}
