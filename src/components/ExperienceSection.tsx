"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, MapPin } from "lucide-react";
import type { PortfolioExperience } from "@/lib/portfolio-db";

const DOMAIN_FILTERS = [
  "All",
  "Social & Creative",
  "Real Estate & Ops",
  "Healthcare",
] as const;

export function ExperienceSection({
  experience,
}: {
  experience: PortfolioExperience[];
}) {
  const [domainFilter, setDomainFilter] = useState<string>("All");
  const [expandedId, setExpandedId] = useState<string>(experience[0]?.id ?? "");

  const visibleExperience = useMemo(() => {
    if (domainFilter === "All") return experience;
    return experience.filter((item) => item.domain === domainFilter);
  }, [domainFilter, experience]);

  return (
    <section
      id="experience"
      className="border-y border-[var(--border)] bg-[var(--surface)]/60 px-4 py-20 sm:px-6 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left sticky intro */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
                (03) Experience
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-[var(--ink)] sm:text-4xl">
                Proven across{" "}
                <span className="font-serif font-normal italic text-[var(--accent)]">
                  media, property
                </span>{" "}
                &amp; clinical care.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
                Every role sharpened independent ownership, stakeholder empathy,
                and calm execution—filter by discipline or click any role to
                expand highlights.
              </p>

              {/* Domain filter pills */}
              <div className="mt-6 flex flex-wrap gap-1.5">
                {DOMAIN_FILTERS.map((filter) => {
                  const active = domainFilter === filter;
                  return (
                    <button
                      key={filter}
                      type="button"
                      onClick={() => setDomainFilter(filter)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                        active
                          ? "bg-[var(--ink)] text-[#fbf9f5]"
                          : "border border-[var(--border)] bg-[var(--bg)] text-[var(--ink-muted)] hover:border-[var(--ink)] hover:text-[var(--ink)]"
                      }`}
                    >
                      {filter}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right expandable timeline */}
          <div className="space-y-4 lg:col-span-8">
            <AnimatePresence mode="popLayout">
              {visibleExperience.map((item, idx) => {
                const isOpen = expandedId === item.id;
                return (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{
                      duration: 0.4,
                      delay: Math.min(idx * 0.05, 0.2),
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`overflow-hidden rounded-[1.6rem] border transition-colors ${
                      isOpen
                        ? "border-[var(--ink)]/25 bg-[var(--surface)] shadow-[0_14px_38px_-24px_rgba(20,19,17,0.22)]"
                        : "border-[var(--border)] bg-[var(--bg)] hover:border-[var(--ink)]/20"
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setExpandedId(isOpen ? "" : item.id)}
                      className="flex w-full items-start justify-between gap-4 p-5 text-left sm:p-7"
                    >
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                          <span>{item.index}</span>
                          <span>·</span>
                          <span>{item.period}</span>
                          <span className="rounded-full bg-[var(--surface-soft)] px-2.5 py-0.5 text-[10px] font-medium text-[var(--ink)]">
                            {item.domain}
                          </span>
                          {item.current && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-medium text-emerald-700 ring-1 ring-emerald-200">
                              <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                              Current
                            </span>
                          )}
                        </div>

                        <h3 className="text-xl font-semibold tracking-tight text-[var(--ink)] sm:text-2xl">
                          {item.role}
                        </h3>

                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[var(--ink-muted)]">
                          <span className="font-medium text-[var(--ink)]">
                            {item.company}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" />
                            {item.employmentType} · {item.mode}
                          </span>
                        </div>
                      </div>

                      <span
                        className={`mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] transition-transform duration-300 ${
                          isOpen ? "rotate-180 bg-[var(--ink)] text-white" : ""
                        }`}
                      >
                        <ChevronDown className="h-4 w-4" />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            duration: 0.28,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-[var(--border)] px-5 pb-6 pt-5 sm:px-7">
                            <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
                              {item.summary}
                            </p>

                            <ul className="mt-4 space-y-2.5">
                              {item.highlights.map((bullet) => (
                                <li
                                  key={bullet}
                                  className="flex items-start gap-3 text-sm leading-relaxed text-[var(--ink)]"
                                >
                                  <span
                                    aria-hidden="true"
                                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                                  />
                                  <span>{bullet}</span>
                                </li>
                              ))}
                            </ul>

                            <div className="mt-5 flex flex-wrap gap-1.5">
                              {item.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="rounded-full bg-[var(--surface-soft)] px-3 py-1 text-xs font-medium text-[var(--ink-muted)]"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
