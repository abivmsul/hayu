"use client";
import { Player } from "./Player";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  FileText,
  TrendingUp,
  X,
} from "lucide-react";
import type { PortfolioProject } from "@/lib/portfolio-db";

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function ProjectModal({
  project,
  onClose,
  onPrev,
  onNext,
}: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") onPrev();
      if (event.key === "ArrowRight") onNext();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose, onPrev, onNext]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#141311]/70 p-3 backdrop-blur-sm sm:p-6"
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-[2rem] border border-[var(--border)] bg-[var(--bg)] shadow-2xl"
          >
            {/* Top visual banner */}
            <div className="relative w-full bg-[var(--surface-soft)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={project.image}
                alt={project.imageAlt}
                className="mx-auto max-h-[58dvh] w-full object-contain"
              />

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--surface)]/95 text-[var(--ink)] shadow-md transition-colors hover:bg-[var(--accent)] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex flex-col justify-between gap-4 bg-[#211f2e] p-6 text-white sm:flex-row sm:items-center">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/80">
                    Case Study {project.index} · {project.client} · {project.year}
                  </p>
                  <h3
                    id="case-study-title"
                    className="mt-1.5 text-2xl font-semibold tracking-tight sm:text-4xl"
                  >
                    {project.title}
                  </h3>
                  {project.role && (
                    <p className="mt-1 text-xs text-white/80 sm:text-sm">
                      Role: <span className="font-medium text-white">{project.role}</span>
                    </p>
                  )}
                </div>

                {project.metric && (
                  <div className="inline-flex w-fit items-center gap-2 rounded-2xl border border-white/20 bg-[#141311]/70 px-4 py-2.5 backdrop-blur-md">
                    <TrendingUp className="h-4 w-4 shrink-0 text-[#ff8f78]" />
                    <div>
                      <div className="text-base font-semibold leading-none text-white">
                        {project.metric}
                      </div>
                      {project.metricLabel && (
                        <div className="mt-0.5 text-[10px] text-white/75">
                          {project.metricLabel}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Content body */}
            <div className="p-5 sm:p-8">
              <div className="grid gap-8 md:grid-cols-12">
                <div className="space-y-6 md:col-span-7">
                  <div>
                    <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
                      The Problem
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--ink)] sm:text-base">
                      {project.challenge}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
                      How It Was Solved
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
                      {project.approach}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5">
                    <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--ink)]">
                      Outcome &amp; Improvement
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
                      {project.outcome}
                    </p>

                    {project.impactPoints && project.impactPoints.length > 0 && (
                      <ul className="mt-4 space-y-2 border-t border-[var(--border)] pt-3.5">
                        {project.impactPoints.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2.5 text-sm text-[var(--ink)]"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>

                <div className="space-y-6 md:col-span-5">
                  <div>
                    <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                      Deliverables Shipped
                    </h4>
                    <ul className="mt-3 space-y-2">
                      {project.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-[var(--ink)]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                      Channels / Scope
                    </h4>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {project.platforms.map((platform) => (
                        <span
                          key={platform}
                          className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs font-medium text-[var(--ink)]"
                        >
                          {platform}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                      Tools &amp; Stack
                    </h4>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {project.tools.map((tool) => (
                        <span
                          key={tool}
                          className="rounded-full bg-[var(--surface-soft)] px-3 py-1 text-xs font-medium text-[var(--ink-muted)]"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Attached Media Assets from Neon Object Storage */}
              {project.media && project.media.length > 0 && (
                <div className="mt-8 border-t border-[var(--border)] pt-6">
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
                    Proof &amp; Attached Files
                  </h4>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {project.media.map((asset) => (
                      <div
                        key={asset.id}
                        className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]"
                      >
                        {asset.fileType === "IMAGE" ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={asset.url}
                            alt={asset.title}
                            className="mx-auto max-h-[58dvh] w-auto object-contain"
                          />
                        ) : asset.fileType === "VIDEO" ? (
                          <Player key={asset.url} asset={asset}  />
                        ) : (
                          <a
                            href={asset.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-3 p-4 hover:bg-[var(--surface-soft)]"
                          >
                            <FileText className="h-5 w-5 text-[var(--accent)]" />
                            <span className="truncate text-sm font-medium">
                              {asset.title}
                            </span>
                          </a>
                        )}
                        <div className="px-3.5 py-2.5 text-xs font-medium text-[var(--ink)]">
                          {asset.title}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Footer navigation */}
              <div className="mt-8 flex items-center justify-between border-t border-[var(--border)] pt-5">
                <button
                  type="button"
                  onClick={onPrev}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--ink)]"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Previous</span>
                </button>
                <span className="hidden font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)] sm:inline">
                  Use arrow keys to browse
                </span>
                <button
                  type="button"
                  onClick={onNext}
                  className="inline-flex items-center gap-2 rounded-full bg-[#211e2b] px-4 py-2 text-sm font-medium text-[#fbf9f5] transition-colors hover:bg-[var(--accent)]"
                >
                  <span>Next</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
