"use client";
import { Player } from "./Player";

import { useRef, useEffect, useMemo, useState } from "react";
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
  projects: import("@/lib/portfolio-db").PortfolioProject[];
}


export function MediaGallerySection({ media: assets, projects }: MediaGallerySectionProps) {
  const media=useMemo<PortfolioMediaAsset[]>(()=>assets.length?assets:projects.map(p=>({
    id:p.id,title:p.title,caption:p.summary,category:p.category,fileType:"IMAGE",url:p.image,
    bucketKey:null,sizeBytes:0,mimeType:"image/jpeg",featured:false,sortOrder:0,projectId:p.id,createdAt:""
  })),[assets,projects]);
  const strip=useRef<HTMLDivElement>(null);
  const [scroll,setScroll]=useState({left:0,max:0});
  const [filter, setFilter] = useState<string>("All");
  const [activeAsset, setActiveAsset] = useState<PortfolioMediaAsset | null>(
    null
  );

  const visibleCategories = useMemo(() => {
    const present = new Set(media.map((m) => m.category));
    return [...new Set([...MEDIA_FILTERS,...present])].filter((c) => c === "All" || present.has(c));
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

  useEffect(()=>{
    const el=strip.current;
    if(!el)return;
    const sync=()=>setScroll({left:Math.round(el.scrollLeft),max:el.scrollWidth-el.clientWidth});
    const observer=new ResizeObserver(sync);
    observer.observe(el);
    Array.from(el.children).forEach(item=>observer.observe(item));
    el.addEventListener("scroll",sync);
    sync();
    return ()=>{observer.disconnect();el.removeEventListener("scroll",sync)};
  },[filtered]);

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
              (02) Gallery
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-[var(--ink)] sm:text-5xl">Visual <em>archive</em></h2>
          </div>

          <div className="filmControls" hidden={!scroll.max}>{[-1,1].map(d=><button key={d} disabled={d<0?scroll.left<=1:scroll.left>=scroll.max-1} aria-label={d<0?"Scroll gallery left":"Scroll gallery right"} onClick={()=>{
            const el=strip.current;
            if(!el)return;
            const points=Array.from(el.children).map(child=>child.getBoundingClientRect().left-el.getBoundingClientRect().left);
            const delta=d>0?points.find(x=>x>2):points.reverse().find(x=>x< -2);
            el.scrollBy({left:delta??d*el.clientWidth});
          }}>{d<0?"←":"→"}</button>)}</div>
        </div>

        {/* Category filter tabs */}
        <div className="mt-10 flex flex-wrap items-center gap-2">
          {visibleCategories.map((cat) => {
            const isActive = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {setFilter(cat);strip.current?.scrollTo({left:0,behavior:"instant"})}}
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
                    className="absolute inset-0 rounded-full bg-[#211e2b]"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        {/* Dynamic gallery grid */}
        <div ref={strip} className="film" aria-label="Portfolio gallery" role="region">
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
                className="group text-left"
              >
                <div className="filmArt">
                  {item.fileType === "IMAGE" ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={item.url}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-contain"
                    />
                  ) : item.fileType === "VIDEO" ? (
                    <>
                      <Player key={item.url} asset={item} preview />
                      <div className="absolute inset-0 flex items-center justify-center bg-[#141311]/30 transition-colors group-hover:bg-[#141311]/45">
                        <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[var(--surface)] text-[var(--ink)] shadow-lg transition-transform group-hover:scale-110">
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

                </div>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[var(--surface)]/92 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-[var(--ink)] backdrop-blur-sm">
                      {item.fileType === "VIDEO" ? (
                        <Film className="h-3 w-3 text-[var(--accent)]" />
                      ) : item.fileType === "IMAGE" ? (
                        <ImageIcon className="h-3 w-3 text-[var(--accent)]" />
                      ) : (
                        <FileText className="h-3 w-3 text-[var(--accent)]" />
                      )}
                      {item.category}
                    </span>
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--surface)]/92 text-[var(--ink)] opacity-0 transition-all group-hover:opacity-100">
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>

                <div className="mt-3 flex gap-3 items-baseline"><small>{String(idx+1).padStart(2,"0")}</small><strong>{item.title}</strong></div>
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
        {scroll.max>0&&<input aria-label="Scroll gallery" className="scrubber"
          onKeyDown={event=>{
            if(event.key==="ArrowRight"||event.key==="ArrowLeft"){
              event.preventDefault();
              const el=strip.current;
              if(el)el.scrollBy({left:(event.key==="ArrowRight"?1:-1)*el.clientWidth});
            }
          }} type="range" min={0} max={scroll.max} value={scroll.left}
          onChange={e=>strip.current?.scrollTo({left:Number(e.target.value),behavior:"instant"})}/>}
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
                className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-black transition-colors hover:bg-[var(--accent)] hover:text-white"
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
                  <Player key={activeAsset.url} asset={activeAsset} autoPlay />
                ) : (
                  <div className="flex flex-col items-center gap-4 py-14 text-center">
                    <span className="inline-flex h-16 w-16 items-center justify-center rounded-3xl bg-white/10 text-[#d0f777]">
                      <FileText className="h-8 w-8" />
                    </span>
                    <p className="max-w-sm text-sm text-white/75">
                      Open or download this document to view the full layout.
                    </p>
                    <a
                      href={activeAsset.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-white hover:bg-[#5929d4]"
                    >
                      <Download className="h-4 w-4" />
                      <span>Open / Download File</span>
                    </a>
                  </div>
                )}
              </div>

              <div className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center sm:p-7">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#d0f777]">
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
