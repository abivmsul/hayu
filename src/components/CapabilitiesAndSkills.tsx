"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Building2,
  CheckCircle2,
  Globe,
  HeartPulse,
  Layers,
  PenTool,
  Sparkles,
  Wifi,
} from "lucide-react";
import type {
  PortfolioLanguage,
  PortfolioProfile,
  PortfolioService,
  PortfolioSkill,
} from "@/lib/portfolio-db";

const SKILL_FILTERS = [
  "All",
  "Social & Design",
  "Real Estate",
  "Healthcare",
  "Remote Ops",
] as const;

const SERVICE_ICONS = [Layers, PenTool, Building2, HeartPulse];

interface CapabilitiesProps {
  profile: PortfolioProfile;
  services: PortfolioService[];
  skills: PortfolioSkill[];
  languages: PortfolioLanguage[];
}

export function CapabilitiesAndSkills({
  profile,
  services,
  skills,
  languages,
}: CapabilitiesProps) {
  const [skillFilter, setSkillFilter] = useState<string>("All");

  const visibleSkills = useMemo(() => {
    if (skillFilter === "All") return skills;
    return skills.filter((skill) => skill.category === skillFilter);
  }, [skillFilter, skills]);

  return (
    <section id="capabilities" className="px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl space-y-20">
        {/* Services 2x2 Bento */}
        <div>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
                (04) Capabilities
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-[var(--ink)] sm:text-5xl">
                Four disciplines, one{" "}
                <span className="font-serif font-normal italic">
                  remote-ready
                </span>{" "}
                mindset.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[var(--ink-muted)]">
              Creative storytelling meets operational precision and empathetic
              care—ready to plug smoothly into fully remote teams.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {services.map((service, index) => {
              const Icon = SERVICE_ICONS[index % SERVICE_ICONS.length] ?? Sparkles;
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group flex flex-col justify-between rounded-[1.75rem] border border-[var(--border)] bg-[var(--surface)] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--ink)]/25 hover:shadow-[0_18px_40px_-24px_rgba(20,19,17,0.22)] sm:p-8"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--surface-soft)] text-[var(--ink)] transition-colors duration-300 group-hover:bg-[var(--accent)] group-hover:text-white">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-mono text-xs text-[var(--ink-muted)]">
                        {service.index}
                      </span>
                    </div>

                    <h3 className="mt-6 text-xl font-semibold tracking-tight text-[var(--ink)] sm:text-2xl">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-muted)]">
                      {service.description}
                    </p>
                  </div>

                  <ul className="mt-6 space-y-2 border-t border-[var(--border)] pt-5">
                    {service.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-center gap-2.5 text-xs font-medium text-[var(--ink)] sm:text-[13px]"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* About + Skills + Languages Bento */}
        <div id="about" className="grid gap-6 scroll-mt-24 lg:grid-cols-12">
          {/* About & Remote Readiness Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between rounded-[2rem] border border-[var(--border)] bg-[var(--surface-soft)] p-6 sm:p-9 lg:col-span-5"
          >
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
                (05) About {profile.name.split(" ")[0]}
              </p>
              <h3 className="mt-3 font-serif text-3xl italic leading-snug text-[var(--ink)] sm:text-4xl">
                Empathetic, organized, built for remote ownership.
              </h3>
              <p className="mt-5 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-[15px]">
                {profile.about}
              </p>
            </div>

            <div className="mt-8 space-y-3 border-t border-[var(--border)] pt-6">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink)]">
                <Wifi className="h-3.5 w-3.5 text-[var(--accent)]" />
                <span>Remote Work Readiness</span>
              </div>

              <div className="space-y-2.5">
                {profile.remoteReadiness.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--ink-muted)]"
                  >
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
                    <span>
                      <strong className="font-semibold text-[var(--ink)]">
                        {item.label}:
                      </strong>{" "}
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Interactive Skills + Languages */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-9 lg:col-span-7"
          >
            <div>
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
                  Core Competencies &amp; Toolkit
                </p>
                <h3 className="mt-1 text-2xl font-semibold tracking-tight text-[var(--ink)]">
                  Remote-ready skills across every domain
                </h3>
              </div>

              {/* Filter pills */}
              <div className="mt-5 flex flex-wrap gap-1.5">
                {SKILL_FILTERS.map((filter) => {
                  const active = skillFilter === filter;
                  return (
                    <button
                      key={filter}
                      type="button"
                      onClick={() => setSkillFilter(filter)}
                      className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                        active
                          ? "text-[#fbf9f5]"
                          : "bg-[var(--surface-soft)] text-[var(--ink-muted)] hover:text-[var(--ink)]"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="activeSkillFilter"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 32,
                          }}
                          className="absolute inset-0 rounded-full bg-[var(--ink)]"
                        />
                      )}
                      <span className="relative z-10">{filter}</span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {visibleSkills.map((skill) => (
                  <span
                    key={skill.id}
                    className="inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)]/50 hover:bg-[var(--accent-soft)]/50 sm:text-[13px]"
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>

            {/* Languages bar */}
            <div className="mt-10 border-t border-[var(--border)] pt-6">
              <div className="mb-4 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                <Globe className="h-3.5 w-3.5 text-[var(--accent)]" />
                <span>Languages</span>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                {languages.map((lang) => (
                  <div
                    key={lang.id}
                    className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-3.5"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-sm font-semibold text-[var(--ink)]">
                        {lang.name}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[11px] text-[var(--ink-muted)]">
                      {lang.proficiency}
                    </p>
                    <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[var(--border)]">
                      <motion.div
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: lang.levelPercent / 100 }}
                        viewport={{ once: true, amount: "some" }}
                        transition={{
                          duration: 0.7,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        style={{ transformOrigin: "left" }}
                        className="h-full w-full rounded-full bg-[var(--accent)]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
