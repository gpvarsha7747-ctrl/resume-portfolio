"use client";

import Image from "next/image";
import Link from "next/link";
import { usePortfolio } from "@/context/PortfolioContext";
import { Project } from "@/data/portfolioData";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const { isBookmarked, dispatch } = usePortfolio();
  const bookmarked = isBookmarked(project.id);

  return (
    <article className="group bg-surface-card rounded-card shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden border border-border-subtle">
      <div className="relative w-full aspect-video overflow-hidden bg-surface-card">
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="p-6">
        <div className="flex items-start justify-between gap-3 mb-3">
          <h3 className="text-h3 font-semibold text-text-primary tracking-tight">
            {project.title}
          </h3>
          <button
            onClick={() => dispatch({ type: "TOGGLE_BOOKMARK", payload: project.id })}
            className="shrink-0 p-1 text-text-muted hover:text-brand-accent transition-colors"
            aria-label={bookmarked ? "Remove bookmark" : "Add bookmark"}
          >
            <svg className="w-5 h-5" fill={bookmarked ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
            </svg>
          </button>
        </div>
        <p className="text-body text-text-secondary leading-relaxed mb-4">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs font-medium px-2.5 py-1 rounded-badge bg-brand-accent/10 text-brand-accent"
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="flex items-center gap-4">
          <Link
            href={project.liveUrl}
            className="text-sm font-medium text-brand-accent hover:text-brand-accent-hover transition-colors"
            target="_blank"
            rel="noopener noreferrer"
          >
            Live Demo &rarr;
          </Link>
          <Link
            href={project.repoUrl}
            className="text-sm font-medium text-text-secondary hover:text-text-primary transition-colors"
            target="_blank"
            rel="noopener noreferrer"
          >
            Source Code
          </Link>
        </div>
      </div>
    </article>
  );
}
