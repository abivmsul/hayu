"use client";
import {CalendarDays,Building2,Check,TrendingUp,Plus,MapPin} from "lucide-react";
import {useState} from "react";
import type {PortfolioExperience} from "@/lib/portfolio-db";

export function ExperienceSection({experience}:{experience:PortfolioExperience[]}){
 const [domain,setDomain]=useState("All");
 return <section id="experience" className="spread history">
  <div>
   <h2>My <em>experience</em></h2>
   <div className="lineFilters">
    {["All",...new Set(experience.map(e=>e.domain))].map(d=>
     <button key={d} aria-pressed={d===domain} onClick={()=>setDomain(d)}>{d}</button>)}
   </div>
  </div>
  <div className="timeline">
   {experience.filter(e=>domain==="All"||domain===e.domain).map((e,i)=>
    <details key={domain+e.id} open={i===0}>
     <summary>
      <span className="roleDate"><CalendarDays/>{e.period}{e.current&&<b>Current</b>}</span>
      <h3>{e.role}</h3>
      <span className="roleMeta"><span><Building2/>{e.company}</span>
       {e.mode&&<span><MapPin/>{e.mode}</span>}{e.employmentType}</span>
      <Plus className="toggleRole"/>
     </summary>
     <div className="roleStory">
      {e.keyResult&&<div className="roleImpact"><TrendingUp/><div><small>Key result</small><strong>{e.keyResult}</strong></div></div>}
      <p>{e.summary}</p>
      <ul>{e.highlights.map(h=><li key={h}><Check/>{h}</li>)}</ul>
      <div className="roleTags">{e.tags.map(tag=><span key={tag}>{tag}</span>)}</div>
     </div>
    </details>)}
  </div>
 </section>
}