"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  MapPin,
  Phone,
  Sparkles,
} from "lucide-react";
import type { PortfolioProfile, PortfolioProject } from "@/lib/portfolio-db";

interface HeroProps {
  profile: PortfolioProfile;
  projects: PortfolioProject[];
}

export function Hero({ profile, projects }: HeroProps) {
  const heroDeck = useMemo(() => {
    const featured = projects.filter((p) => p.featured);
    const pool = featured.length >= 2 ? featured : projects;
    return pool.slice(0, 3);
  }, [projects]);

  const [activeCard, setActiveCard] = useState(0);

  return (
    <section
      id="top"
      className="relative px-4 pb-16 pt-28 sm:px-6 sm:pb-24 sm:pt-36 lg:pt-40"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left editorial column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="mb-6 inline-flex flex-wrap items-center gap-2.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--ink-muted)] shadow-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
              </span>
              <span className="text-[var(--ink)]">{profile.availability}</span>
              <span className="hidden text-[var(--border)] sm:inline">|</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3 w-3 text-[var(--accent)]" />
                {profile.location}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="text-[clamp(2.55rem,5.6vw,4.75rem)] font-semibold leading-[1.03] tracking-[-0.035em] text-[var(--ink)]"
            >
              Turning complex ideas into clear{" "}
              <span className="font-serif font-normal italic tracking-[-0.01em] text-[var(--accent)]">
                stories
              </span>{" "}
              &amp; calm operations.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: 0.16,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-6 max-w-xl text-base leading-relaxed text-[var(--ink-muted)] sm:text-lg"
            >
              Hi, I&apos;m{" "}
              <strong className="font-semibold text-[var(--ink)]">
                {profile.name}
              </strong>{" "}
              — based in {profile.location}. {profile.heroLead}
            </motion.p>

            {/* Target roles micro-pills */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.2,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-5 flex flex-wrap gap-1.5"
            >
              {profile.targetRoles.map((role) => (
                <span
                  key={role}
                  className="rounded-full bg-[var(--surface-soft)] px-3 py-1 text-[11px] font-medium text-[var(--ink)]"
                >
                  {role}
                </span>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: 0.26,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href="#work"
                className="group inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-6 py-3.5 text-sm font-medium text-[#fbf9f5] shadow-sm transition-all hover:bg-[var(--accent)] hover:shadow-md"
              >
                <span>Explore selected work</span>
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-5 py-3.5 text-sm font-medium text-[var(--ink)] transition-all hover:border-[var(--ink)]"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-4 w-4 text-[var(--ink-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--ink)]" />
              </a>

              <a
                href={`tel:${profile.phone}`}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-5 py-3.5 text-sm font-medium text-[var(--ink)] transition-all hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>{profile.phoneDisplay}</span>
              </a>
            </motion.div>

            {/* Compact stats row */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: 0.34,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-[var(--border)] pt-6"
            >
              {profile.stats.map((stat) => (
                <div key={stat.label}>
                  <div className="font-serif text-3xl italic tracking-tight text-[var(--ink)] sm:text-4xl">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-xs leading-snug text-[var(--ink-muted)]">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right interactive campaign card stack */}
          {heroDeck.length > 0 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.2,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none"
            >
              <div className="relative aspect-[4/5] w-full sm:aspect-[5/5]">
                {heroDeck.map((project, idx) => {
                  const safeActive = activeCard % heroDeck.length;
                  const offset =
                    (idx - safeActive + heroDeck.length) % heroDeck.length;
                  const isFront = offset === 0;
                  const rotate = offset === 0 ? -1.5 : offset === 1 ? 4.5 : -5;
                  const translateX = offset === 0 ? 0 : offset === 1 ? 18 : -16;
                  const translateY = offset === 0 ? 0 : offset === 1 ? 14 : 26;
                  const scale = offset === 0 ? 1 : offset === 1 ? 0.94 : 0.89;
                  const zIndex = heroDeck.length - offset;

                  return (
                    <motion.button
                      key={project.id}
                      type="button"
                      onClick={() =>
                        setActiveCard((prev) => (prev + 1) % heroDeck.length)
                      }
                      aria-label={`Show next featured portfolio preview (${project.title})`}
                      animate={{
                        rotate,
                        x: translateX,
                        y: translateY,
                        scale,
                        opacity: isFront ? 1 : offset === 1 ? 0.88 : 0.72,
                      }}
                      whileHover={isFront ? { y: -6, rotate: 0 } : undefined}
                      transition={{ type: "spring", stiffness: 260, damping: 24 }}
                      style={{ zIndex }}
                      className="group absolute inset-0 overflow-hidden rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-3 text-left shadow-[0_24px_60px_-24px_rgba(20,19,17,0.28)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                    >
                      <div className="relative h-full w-full overflow-hidden rounded-[1.45rem] bg-[var(--surface-soft)]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={project.image}
                          alt={project.imageAlt}
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#141311]/82 via-[#141311]/18 to-transparent" />

                        <div className="absolute left-4 right-4 top-4 flex items-center justify-between">
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fbf9f5]/92 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-[var(--ink)] backdrop-blur-sm">
                            <Sparkles className="h-3 w-3 text-[var(--accent)]" />
                            {project.category}
                          </span>
                          <span className="rounded-full bg-[#141311]/60 px-2.5 py-1 font-mono text-[10px] text-[#fbf9f5] backdrop-blur-sm">
                            {idx + 1} / {heroDeck.length}
                          </span>
                        </div>

                        <div className="absolute bottom-4 left-4 right-4 text-[#fbf9f5]">
                          <p className="font-mono text-[11px] uppercase tracking-wider text-white/75">
                            {project.client} · {project.year}
                          </p>
                          <h2 className="mt-1 text-xl font-semibold leading-tight tracking-tight sm:text-2xl">
                            {project.title}
                          </h2>
                          <div className="mt-3 flex items-center justify-between border-t border-white/20 pt-2.5 text-xs text-white/85">
                            <span>{project.platforms.slice(0, 3).join(" · ")}</span>
                            <span className="font-mono text-[10px] uppercase tracking-wider">
                              Tap to cycle →
                            </span>
                          </div>
                        </div>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
