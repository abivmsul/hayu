"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Download,
  FileText,
  Film,
  Image as ImageIcon,
  Play,
  X,
} from "lucide-react";
import type { PortfolioMediaAsset } from "@/lib/portfolio-db";

const MEDIA_FILTERS = [
  "All",
  "Graphics",
  "Video",
  "Branding",
  "Print",
  "Real Estate",
  "Care & Comms",
] as const;

interface MediaGallerySectionProps {
  media: PortfolioMediaAsset[];
}

function formatBytes(bytes: number): string {
  if (!bytes || bytes <= 0) return "";
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function MediaGallerySection({ media }: MediaGallerySectionProps) {
  const [filter, setFilter] = useState<string>("All");
  const [activeAsset, setActiveAsset] = useState<PortfolioMediaAsset | null>(
    null
  );

  const visibleCategories = useMemo(() => {
    const present = new Set(media.map((m) => m.category));
    return MEDIA_FILTERS.filter((c) => c === "All" || present.has(c));
  }, [media]);

  const filtered = useMemo(() => {
    if (filter === "All") return media;
    return media.filter((item) => item.category === filter);
  }, [media, filter]);

  useEffect(() => {
    if (!activeAsset) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveAsset(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [activeAsset]);

  if (media.length === 0) return null;

  return (
    <section
      id="studio-gallery"
      className="border-t border-[var(--border)] bg-[var(--surface)]/50 px-4 py-20 sm:px-6 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
              (02) Visual Archive &amp; Reels
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-[var(--ink)] sm:text-5xl">
              Graphics, edited{" "}
              <span className="font-serif font-normal italic text-[var(--accent)]">
                videos
              </span>{" "}
              &amp; deliverables.
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
            A live gallery powered by Neon Postgres &amp; Object Storage—browse
            uploaded designs, reels, posters, and brand documents.
          </p>
        </div>

        {/* Category filter tabs */}
        <div className="mt-10 flex flex-wrap items-center gap-2">
          {visibleCategories.map((cat) => {
            const isActive = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "text-[#fbf9f5]"
                    : "border border-[var(--border)] bg-[var(--bg)] text-[var(--ink-muted)] hover:border-[var(--ink)] hover:text-[var(--ink)]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeMediaFilter"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[var(--ink)]"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        {/* Dynamic gallery grid */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((item, idx) => (
              <motion.button
                key={item.id}
                layout
                type="button"
                onClick={() => setActiveAsset(item)}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.35,
                  delay: Math.min(idx * 0.04, 0.2),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group flex flex-col overflow-hidden rounded-[1.6rem] border border-[var(--border)] bg-[var(--surface)] p-2.5 text-left shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[var(--ink)]/25 hover:shadow-[0_18px_40px_-22px_rgba(20,19,17,0.24)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.15rem] bg-[var(--surface-soft)]">
                  {item.fileType === "IMAGE" ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={item.url}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : item.fileType === "VIDEO" ? (
                    <>
                      <video
                        src={item.url}
                        muted
                        playsInline
                        preload="metadata"
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute inset-0 flex items-center justify-center bg-[#141311]/30 transition-colors group-hover:bg-[#141311]/45">
                        <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#fbf9f5] text-[var(--ink)] shadow-lg transition-transform group-hover:scale-110">
                          <Play className="ml-0.5 h-5 w-5 fill-current" />
                        </span>
                      </div>
                    </>
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[var(--surface-soft)] p-4 text-center">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--surface)] text-[var(--accent)] shadow-xs">
                        <FileText className="h-6 w-6" />
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                        Document / PDF
                      </span>
                    </div>
                  )}

                  <div className="absolute left-3 right-3 top-3 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#fbf9f5]/92 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-[var(--ink)] backdrop-blur-sm">
                      {item.fileType === "VIDEO" ? (
                        <Film className="h-3 w-3 text-[var(--accent)]" />
                      ) : item.fileType === "IMAGE" ? (
                        <ImageIcon className="h-3 w-3 text-[var(--accent)]" />
                      ) : (
                        <FileText className="h-3 w-3 text-[var(--accent)]" />
                      )}
                      {item.category}
                    </span>
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#fbf9f5]/92 text-[var(--ink)] opacity-0 transition-all group-hover:opacity-100">
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>

                <div className="px-2 pb-1.5 pt-3.5">
                  <h3 className="line-clamp-1 text-base font-semibold tracking-tight text-[var(--ink)]">
                    {item.title}
                  </h3>
                  {item.caption && (
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[var(--ink-muted)]">
                      {item.caption}
                    </p>
                  )}
                  <div className="mt-2.5 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
                    <span>{item.projectTitle || item.fileType}</span>
                    {item.sizeBytes > 0 && (
                      <span>{formatBytes(item.sizeBytes)}</span>
                    )}
                  </div>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Lightbox modal */}
      <AnimatePresence>
        {activeAsset && (
          <motion.div
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveAsset(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#141311]/85 p-3 backdrop-blur-sm sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-[2rem] border border-white/10 bg-[#1a1916] text-[#fbf9f5] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveAsset(null)}
                aria-label="Close preview"
                className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[var(--ink)] transition-colors hover:bg-[var(--accent)] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex min-h-[280px] items-center justify-center bg-black/50 p-2 sm:min-h-[420px]">
                {activeAsset.fileType === "IMAGE" ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={activeAsset.url}
                    alt={activeAsset.title}
                    className="max-h-[70vh] w-auto rounded-2xl object-contain"
                  />
                ) : activeAsset.fileType === "VIDEO" ? (
                  <video
                    src={activeAsset.url}
                    controls
                    autoPlay
                    playsInline
                    className="max-h-[70vh] w-full rounded-2xl bg-black"
                  />
                ) : (
                  <div className="flex flex-col items-center gap-4 py-14 text-center">
                    <span className="inline-flex h-16 w-16 items-center justify-center rounded-3xl bg-white/10 text-[#ff8f78]">
                      <FileText className="h-8 w-8" />
                    </span>
                    <p className="max-w-sm text-sm text-white/75">
                      Open or download this document to view the full layout.
                    </p>
                    <a
                      href={activeAsset.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-white hover:bg-[#f25f41]"
                    >
                      <Download className="h-4 w-4" />
                      <span>Open / Download File</span>
                    </a>
                  </div>
                )}
              </div>

              <div className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center sm:p-7">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#ff8f78]">
                    {activeAsset.category} · {activeAsset.fileType}
                    {activeAsset.projectTitle
                      ? ` · ${activeAsset.projectTitle}`
                      : ""}
                  </p>
                  <h3 className="mt-1 text-xl font-semibold sm:text-2xl">
                    {activeAsset.title}
                  </h3>
                  {activeAsset.caption && (
                    <p className="mt-1.5 max-w-xl text-sm text-white/70">
                      {activeAsset.caption}
                    </p>
                  )}
                </div>

                <a
                  href={activeAsset.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-medium text-white hover:bg-white/15"
                >
                  <Download className="h-4 w-4" />
                  <span>Open original</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
