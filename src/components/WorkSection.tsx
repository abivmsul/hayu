"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { PortfolioProject } from "@/lib/portfolio-db";
import { ProjectModal } from "./ProjectModal";

const DEFAULT_CATEGORIES = [
  "All",
  "Social Media",
  "Real Estate & Ops",
  "Brand & Print",
  "Care & Comms",
  "Short-Form Video",
];

export function WorkSection({ projects }: { projects: PortfolioProject[] }) {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const categories = useMemo(() => {
    const set = new Set(DEFAULT_CATEGORIES);
    projects.forEach((p) => set.add(p.category));
    return Array.from(set).filter(
      (cat) => cat === "All" || projects.some((p) => p.category === cat)
    );
  }, [projects]);

  const filtered = useMemo(() => {
    if (activeCategory === "All") return projects;
    return projects.filter((project) => project.category === activeCategory);
  }, [activeCategory, projects]);

  const selectedProject: PortfolioProject | null = useMemo(
    () => projects.find((p) => p.id === selectedId) ?? null,
    [selectedId, projects]
  );

  const handleStep = (direction: -1 | 1) => {
    if (!selectedId) return;
    const pool = filtered.length > 0 ? filtered : projects;
    const idx = pool.findIndex((p) => p.id === selectedId);
    const baseIdx = idx === -1 ? 0 : idx;
    const nextIdx = (baseIdx + direction + pool.length) % pool.length;
    setSelectedId(pool[nextIdx].id);
  };

  return (
    <section id="work" className="px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        {/* Header row */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
              (01) Selected Work
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-[var(--ink)] sm:text-5xl">
              Work built across{" "}
              <span className="font-serif font-normal italic text-[var(--ink)]">
                content, ops &amp; care.
              </span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
            From brand campaigns and short-form video to real-estate writing,
            property operations, and empathetic clinical communication.
          </p>
        </div>

        {/* Interactive Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by discipline"
          className="mt-10 flex flex-wrap items-center gap-2"
        >
          {categories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "text-[#fbf9f5]"
                    : "border border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)] hover:border-[var(--ink)] hover:text-[var(--ink)]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeWorkFilter"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[var(--ink)]"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Bento Grid */}
        <motion.div
          layout
          className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-12"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, index) => {
              const isWide =
                activeCategory === "All" &&
                (index === 0 || index === 3 || index === 4);
              const isFullRow =
                activeCategory === "All" &&
                filtered.length % 2 === 1 &&
                index === filtered.length - 1;
              const colSpan =
                activeCategory === "All"
                  ? isFullRow
                    ? "md:col-span-2 lg:col-span-12"
                    : isWide
                      ? "lg:col-span-7"
                      : "lg:col-span-5"
                  : filtered.length === 1
                    ? "md:col-span-2 lg:col-span-8"
                    : "lg:col-span-6";

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.45,
                    delay: Math.min(index * 0.05, 0.25),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`${colSpan} group`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedId(project.id)}
                    className={`flex h-full w-full overflow-hidden rounded-[1.75rem] border border-[var(--border)] bg-[var(--surface)] p-3 text-left shadow-[0_6px_24px_-16px_rgba(20,19,17,0.16)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--ink)]/25 hover:shadow-[0_22px_45px_-22px_rgba(20,19,17,0.28)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                      isFullRow
                        ? "flex-col lg:flex-row lg:items-stretch lg:gap-6"
                        : "flex-col"
                    }`}
                  >
                    <div
                      className={`relative overflow-hidden rounded-[1.25rem] bg-[var(--surface-soft)] ${
                        isFullRow
                          ? "aspect-[16/9] w-full lg:aspect-auto lg:min-h-[280px] lg:w-[54%] lg:shrink-0"
                          : isWide
                            ? "aspect-[16/10] w-full"
                            : "aspect-[4/3] w-full"
                      }`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#141311]/45 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-80" />

                      <div className="absolute left-3.5 right-3.5 top-3.5 flex items-center justify-between">
                        <span className="rounded-full bg-[#fbf9f5]/92 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-[var(--ink)] backdrop-blur-sm">
                          {project.category}
                        </span>
                        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#fbf9f5]/92 text-[var(--ink)] shadow-sm backdrop-blur-sm transition-transform duration-300 group-hover:rotate-12 group-hover:bg-[var(--accent)] group-hover:text-white">
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </div>
                    </div>

                    <div
                      className={`flex flex-1 flex-col justify-between px-2.5 pb-2 ${
                        isFullRow ? "pt-4 lg:py-4 lg:pr-5" : "pt-4"
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                          <span>
                            {project.index} · {project.client}
                          </span>
                          <span>{project.year}</span>
                        </div>
                        <h3 className="mt-2 text-xl font-semibold tracking-tight text-[var(--ink)] sm:text-2xl">
                          {project.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
                          {project.summary}
                        </p>
                      </div>

                      <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[var(--border)]/80 pt-3.5">
                        {project.platforms.slice(0, 4).map((platform) => (
                          <span
                            key={platform}
                            className="rounded-full bg-[var(--surface-soft)] px-2.5 py-1 text-[11px] font-medium text-[var(--ink-muted)]"
                          >
                            {platform}
                          </span>
                        ))}
                        {project.platforms.length > 4 && (
                          <span className="rounded-full bg-[var(--accent-soft)] px-2.5 py-1 text-[11px] font-medium text-[var(--accent)]">
                            +{project.platforms.length - 4} more
                          </span>
                        )}
                      </div>
                    </div>
                  </button>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedId(null)}
        onPrev={() => handleStep(-1)}
        onNext={() => handleStep(1)}
      />
    </section>
  );
}
