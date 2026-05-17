"use client";

import { usePortfolio } from "@/context/PortfolioContext";
import { useState } from "react";
import { ProjectGrid } from "@/components/portfolio/ProjectGrid";

export default function ProjectsPage() {
  const { state } = usePortfolio();
  const { projects } = state.data;
  const allTags = Array.from(new Set(projects.flatMap((p) => p.tags)));
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const filtered = activeTag
    ? projects.filter((p) => p.tags.includes(activeTag))
    : projects;

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="mb-10">
        <h1 className="text-h1 md:text-5xl font-bold tracking-tight text-text-primary">
          Projects
        </h1>
        <p className="mt-4 text-lg text-text-secondary leading-relaxed max-w-2xl">
          A curated collection of applications, platforms, and tools I've built across industries.
        </p>
      </div>

      <div className="flex flex-wrap gap-2 mb-8">
        <button
          onClick={() => setActiveTag(null)}
          className={`px-3 py-1.5 rounded-badge text-sm font-medium transition-colors ${
            !activeTag
              ? "bg-brand-accent text-white"
              : "bg-surface-card text-text-secondary border border-border-subtle hover:text-text-primary"
          }`}
        >
          All
        </button>
        {allTags.map((tag) => (
          <button
            key={tag}
            onClick={() => setActiveTag(tag === activeTag ? null : tag)}
            className={`px-3 py-1.5 rounded-badge text-sm font-medium transition-colors ${
              activeTag === tag
                ? "bg-brand-accent text-white"
                : "bg-surface-card text-text-secondary border border-border-subtle hover:text-text-primary"
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      <ProjectGrid projects={filtered} />

      {filtered.length === 0 && (
        <div className="text-center py-16">
          <p className="text-text-muted">No projects match this filter.</p>
        </div>
      )}
    </div>
  );
}
