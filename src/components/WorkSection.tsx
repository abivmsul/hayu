"use client";
import {Picker} from "./Picker";

import { useMemo, useState } from "react";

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

  const [preview,setPreview]=useState("");
  const shown=filtered.find(p=>p.id===preview)??filtered[0];
  return (
    <section id="work" className="spread">
      <div className="sectionHead">
        <h2>Selected <em>work</em></h2>
        <Picker aria-label="Filter work" value={activeCategory} onChange={e=>setActiveCategory(e.target.value)}>
          {categories.map(cat=><option key={cat} value={cat}>{cat==="All"?"All disciplines":cat}</option>)}
        </Picker>
      </div>
      {shown && <div className="indexLayout">
        <button className="proof" onClick={()=>setSelectedId(shown.id)}>
          <img key={shown.id} src={shown.image} alt={shown.imageAlt}/>
          <span>{shown.client} · {shown.year}</span>
          <strong>{shown.title} ↗</strong>
        </button>
        <div>{filtered.map((p,i)=>
          <button key={p.id} className="projectRow" data-active={shown.id===p.id}
            onMouseEnter={()=>setPreview(p.id)} onFocus={()=>setPreview(p.id)} onClick={()=>setSelectedId(p.id)}>
            <small>{String(i+1).padStart(2,"0")}</small>
            <img alt="" src={p.image} loading="lazy"/>
            <span>{p.title}<small>{p.category}</small></span><ArrowUpRight/>
          </button>)}
        </div>
      </div>}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedId(null)}
        onPrev={() => handleStep(-1)}
        onNext={() => handleStep(1)}
      />
    </section>
  );
}
