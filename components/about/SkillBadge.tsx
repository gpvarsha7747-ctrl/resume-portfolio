interface SkillBadgeProps {
  name: string;
  level: number;
}

export function SkillBadge({ name, level }: SkillBadgeProps) {
  return (
    <div className="group">
      <div className="flex items-center justify-between mb-2">
        <span className="text-small font-medium text-text-primary">{name}</span>
        <span className="text-small text-text-muted">{level}%</span>
      </div>
      <div className="w-full h-2 bg-border-subtle rounded-badge overflow-hidden">
        <div
          className="h-full bg-brand-accent rounded-badge transition-all duration-700 ease-out"
          style={{ width: `${level}%` }}
        />
      </div>
    </div>
  );
}
