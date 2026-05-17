"use client";

import Image from "next/image";
import { usePortfolio } from "@/context/PortfolioContext";
import { TimelineNode } from "@/components/about/TimelineNode";
import { SkillBlock } from "@/components/about/SkillBlock";

export default function AboutPage() {
  const { state } = usePortfolio();
  const { profile, timeline, skills } = state.data;
  const categories = Array.from(new Set(skills.map((s) => s.category)));

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="mb-12 flex flex-col md:flex-row items-start gap-8">
        <div className="relative w-40 h-40 rounded-full overflow-hidden border-4 border-brand-accent shrink-0">
          <Image
            src={profile.avatar}
            alt={profile.name}
            fill
            className="object-cover"
          />
        </div>
        <div>
          <h1 className="text-h1 md:text-5xl font-bold tracking-tight text-text-primary">
            About Me
          </h1>
          <p className="mt-4 text-lg text-text-secondary leading-relaxed max-w-2xl">
            {profile.bio}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <section>
          <h2 className="text-h2 font-semibold text-text-primary tracking-tight mb-8">
            Experience
          </h2>
          <div>
            {timeline.map((item, i) => (
              <TimelineNode key={item.year} item={item} isLast={i === timeline.length - 1} />
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-h2 font-semibold text-text-primary tracking-tight mb-8">
            Technical Skills
          </h2>
          <div className="space-y-6">
            {categories.map((category) => (
              <SkillBlock key={category} skills={skills} category={category} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
