"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { TechPill } from "@/components/ui/TechPill";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import type { Project } from "@/types";
import { analytics } from "@/lib/analytics";
import { Plus } from "lucide-react";

interface WorkSectionProps {
  projects: Project[];
}

export function WorkSection({ projects }: WorkSectionProps) {
  const tSections = useTranslations("sections");
  const tWork = useTranslations("work");
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const featuredRef = useRef<HTMLDivElement>(null);
  const userSelected = useRef(false);

  // After a card is picked, bring the featured panel into view and move focus to it,
  // so the swap is noticeable and keyboard / screen reader users land on the new content.
  useEffect(() => {
    if (!userSelected.current) return;
    const panel = featuredRef.current;
    if (!panel) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const { top } = panel.getBoundingClientRect();
    // Only scroll when the panel's top is out of view (e.g. above the sticky header)
    if (top < 64 || top > window.innerHeight * 0.5) {
      panel.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    }
    panel.focus({ preventScroll: true });
  }, [featuredIndex]);

  if (!projects || projects.length === 0) return null;

  const featured = projects[featuredIndex];
  const compactProjects = projects.filter((_, i) => i !== featuredIndex);

  return (
    <ScrollReveal>
      <section id="work" className="py-20 px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section header */}
          <div className="flex items-center gap-4 mb-12">
            <span className="font-mono-brand text-xs text-[hsl(var(--primary))] opacity-80 tracking-[1px]">
              02
            </span>
            <h2 className="font-display text-2xl text-[#e8e4df] font-light">
              {tSections("work")}
            </h2>
            <div className="flex-1 h-px bg-white/[0.08]" />
            <span
              className="font-mono-brand text-xs text-right opacity-50"
            >
              {tSections("selectedProjects")}
            </span>
          </div>

          {/* Featured project */}
          <div
            ref={featuredRef}
            tabIndex={-1}
            aria-label={`${tWork("featured")}: ${featured.name}`}
            className="mb-6 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--secondary))]/60"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={featuredIndex}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="border border-white/[0.08] rounded-xl bg-white/[0.02] overflow-hidden"
              >
                <div className="grid grid-cols-1 md:grid-cols-2">
                  {/* Left column */}
                  <div className="p-6 flex flex-col gap-4 md:border-r md:border-white/[0.08]">
                    {/* Featured label */}
                    <div className="flex items-center gap-2">
                      <span
                        className="w-2 h-2 rounded-full bg-secondary"
                      />
                      <span className="font-mono-brand text-xs text-[hsl(var(--secondary))] tracking-[1px] uppercase">
                        {tWork("featured")}
                      </span>
                    </div>

                    {/* Project name */}
                    <h3 className="font-display text-2xl text-[#e8e4df] font-light leading-snug">
                      {featured.name}
                    </h3>

                    {/* Company + period */}
                    <p className="text-[13px] opacity-60 text-[#e8e4df]">
                      {featured.company} · {featured.period}
                    </p>

                    {/* Tech pills */}
                    <div className="flex flex-wrap gap-1.5">
                      {featured.skills.map((skill) => (
                        <TechPill key={skill} name={skill} size="md" />
                      ))}
                    </div>

                    {/* Role context */}
                    <div className="mt-auto pt-4 border-t border-white/[0.08]">
                      <p className="text-[13px] italic opacity-60 text-[#e8e4df]">
                        {tWork(`role${featured.role}`)}
                      </p>
                    </div>
                  </div>

                  {/* Right column */}
                  <div className="p-6 flex flex-col gap-6">
                    {/* Problem */}
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center gap-3">
                        <span
                          className="block rounded-full w-4 h-0.5 bg-primary"
                        />
                        <span
                          className="font-mono-brand text-xs tracking-[1px] uppercase text-primary"
                        >
                          {tWork("problem")}
                        </span>
                      </div>
                      <p className="text-[13px] opacity-60 leading-relaxed text-[#e8e4df]">
                        {featured.problem}
                      </p>
                    </div>

                    {/* Craft */}
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center gap-3">
                        <span
                          className="block rounded-full w-4 h-0.5 bg-secondary"
                        />
                        <span
                          className="font-mono-brand text-xs tracking-[1px] uppercase text-secondary"
                        >
                          {tWork("craft")}
                        </span>
                      </div>
                      <p className="text-[13px] opacity-60 leading-relaxed text-[#e8e4df]">
                        {featured.craft}
                      </p>
                    </div>

                    {/* Impact */}
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center gap-3">
                        <span
                          className="block rounded-full w-4 h-0.5 bg-accent"
                        />
                        <span
                          className="font-mono-brand text-xs tracking-[1px] uppercase text-accent"
                        >
                          {tWork("impact")}
                        </span>
                      </div>
                      <p className="text-[13px] opacity-60 leading-relaxed text-[#e8e4df]">
                        {featured.impact}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Compact cards */}
          <div className="flex flex-col md:flex-row gap-3">
            {projects.map((project, i) => {
              if (i === featuredIndex) return null;
              return (
                <button
                  type="button"
                  key={`${project.company}-${project.name}-${i}`}
                  aria-describedby={`project-hint-${i}`}
                  onClick={() => {
                    analytics.projectView(project.name);
                    userSelected.current = true;
                    setFeaturedIndex(i);
                  }}
                  className="group relative flex-1 min-w-0 bg-white/[0.02] border border-white/[0.08] rounded-lg p-4 cursor-pointer text-left hover:border-white/[0.15] hover:-translate-y-0.5 transition-all flex flex-col"
                >
                  {/* Expand icon: the card opens in the featured panel above, it is not an external link */}
                  <Plus
                    size={16}
                    aria-hidden="true"
                    className="absolute top-3 right-3 text-white/40 transition-colors group-hover:text-white/80"
                  />

                  {/* Project name */}
                  <p className="text-[14px] font-semibold text-[#e8e4df] mb-1 pr-4 break-words hyphens-auto">
                    {project.name}
                  </p>

                  {/* Company + period */}
                  <p
                    className="text-[13px] text-[#e8e4df] mb-3 opacity-60"
                  >
                    {project.company} · {project.period}
                  </p>

                  {/* Tech pills row */}
                  <div className="flex flex-wrap gap-1 mt-auto">
                    {project.skills.slice(0, 3).map((skill) => (
                      <TechPill key={skill} name={skill} size="sm" />
                    ))}
                    {project.skills.length > 3 && (
                      <span className="font-mono-brand text-xs text-white/50 self-center">
                        +{project.skills.length - 3}
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Screen reader hints for the cards, referenced by aria-describedby */}
          <div hidden>
            {projects.map((project, i) => (
              <span key={`${project.company}-${project.name}`} id={`project-hint-${i}`}>
                {tWork("showDetails", { name: project.name })}
              </span>
            ))}
          </div>

          {/* Full details of the non-featured projects: visually hidden, kept in the HTML for screen readers and crawlers */}
          <div className="sr-only">
            {compactProjects.map((project) => (
              <article key={`${project.company}-${project.name}`}>
                <h3>{project.name}</h3>
                <p>{project.company} · {project.period} · {tWork(`role${project.role}`)}</p>
                <p>{project.description}</p>
                <p>{tWork("problem")}: {project.problem}</p>
                <p>{tWork("craft")}: {project.craft}</p>
                <p>{tWork("impact")}: {project.impact}</p>
                <p>{project.skills.join(", ")}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </ScrollReveal>
  );
}
