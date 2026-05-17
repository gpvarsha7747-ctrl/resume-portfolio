import { Skill } from "@/data/portfolioData";
import { SkillBadge } from "@/components/about/SkillBadge";

interface SkillBlockProps {
  skills: Skill[];
  category: string;
}

export function SkillBlock({ skills, category }: SkillBlockProps) {
  const filtered = skills.filter((s) => s.category === category);

  return (
    <div className="bg-surface-card rounded-card shadow-card p-6 border border-border-subtle">
      <h3 className="text-h3 font-semibold text-text-primary tracking-tight mb-4">
        {category}
      </h3>
      <div className="space-y-4">
        {filtered.map((skill) => (
          <SkillBadge key={skill.name} name={skill.name} level={skill.level} />
        ))}
      </div>
    </div>
  );
}
