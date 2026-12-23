"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, CheckCircle2, FileText, X } from "lucide-react";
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
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-[var(--surface-soft)] sm:aspect-[21/10]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={project.image}
                alt={project.imageAlt}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#141311]/80 via-[#141311]/20 to-transparent" />

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#fbf9f5]/95 text-[var(--ink)] shadow-md transition-colors hover:bg-[var(--accent)] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="absolute bottom-5 left-5 right-5 text-[#fbf9f5] sm:bottom-7 sm:left-8 sm:right-8">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/80">
                  Case Study {project.index} · {project.client} · {project.year}
                </p>
                <h3
                  id="case-study-title"
                  className="mt-1.5 text-2xl font-semibold tracking-tight sm:text-4xl"
                >
                  {project.title}
                </h3>
              </div>
            </div>

            {/* Content body */}
            <div className="p-5 sm:p-8">
              <div className="grid gap-8 md:grid-cols-12">
                <div className="space-y-6 md:col-span-7">
                  <div>
                    <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
                      The Brief
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--ink)] sm:text-base">
                      {project.challenge}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
                      Creative Approach
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
                      {project.approach}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5">
                    <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--ink)]">
                      Outcome
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
                      {project.outcome}
                    </p>
                  </div>
                </div>

                <div className="space-y-6 md:col-span-5">
                  <div>
                    <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                      Deliverables
                    </h4>
                    <ul className="mt-3 space-y-2">
                      {project.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-[var(--ink)]"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                      Platforms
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
                      Tools Used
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
                    Attached Graphics, Videos &amp; Files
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
                            className="aspect-[16/10] w-full object-cover"
                          />
                        ) : asset.fileType === "VIDEO" ? (
                          <video
                            src={asset.url}
                            controls
                            playsInline
                            className="aspect-[16/10] w-full bg-black object-cover"
                          />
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
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-4 py-2 text-sm font-medium text-[#fbf9f5] transition-colors hover:bg-[var(--accent)]"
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
