import { TimelineItem } from "@/data/portfolioData";

interface TimelineNodeProps {
  item: TimelineItem;
  isLast?: boolean;
}

export function TimelineNode({ item, isLast }: TimelineNodeProps) {
  return (
    <div className="relative pl-8 pb-8 group">
      {!isLast && (
        <div className="absolute left-3 top-3 bottom-0 w-px bg-border-subtle group-last:hidden" />
      )}
      <div className="absolute left-0 top-1.5 w-6 h-6 rounded-full bg-surface-card border-2 border-brand-accent flex items-center justify-center">
        <div className="w-2 h-2 rounded-full bg-brand-accent" />
      </div>
      <div className="bg-surface-card rounded-card shadow-card p-6 border border-border-subtle hover:shadow-card-hover transition-shadow">
        <span className="text-small font-semibold text-brand-accent">{item.year}</span>
        <h3 className="text-h3 font-semibold text-text-primary mt-1 tracking-tight">
          {item.title}
        </h3>
        <p className="text-small font-medium text-text-secondary mb-2">{item.company}</p>
        <p className="text-body text-text-secondary leading-relaxed">{item.description}</p>
      </div>
    </div>
  );
}
