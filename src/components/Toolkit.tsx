"use client";
import {useState} from "react";
import {
  CalendarDays, Globe2, Wifi, BadgeCheck, MessagesSquare, ListChecks,
  Users, Handshake, Database, Cloud, PanelsTopLeft, Video, Palette,
  Building2, HeartPulse, Laptop, Megaphone, PenTool, TrendingUp,
  Printer, Search, Map, FileCheck, Wrench, BookOpen, Timer, Film,
  ClipboardList, LayoutGrid, type LucideIcon
} from "lucide-react";
import type {PortfolioData} from "@/lib/portfolio-db";

const icons:[RegExp,LucideIcon][]=[
 [/async|communication/i,MessagesSquare],[/ownership/i,ListChecks],
 [/stakeholder|tenant/i,Users],[/interpersonal/i,Handshake],
 [/CRM/i,Database],[/google/i,Cloud],[/office|web/i,PanelsTopLeft],
 [/conferenc/i,Video],[/video|screenflow/i,Film],[/calendar|planning/i,CalendarDays],
 [/trend/i,TrendingUp],[/print/i,Printer],[/SEO/i,Search],[/guide/i,Map],
 [/docs|editing/i,FileCheck],[/maintenance/i,Wrench],[/education/i,BookOpen],
 [/time/i,Timer],[/documentation|reporting/i,ClipboardList],
 [/design|creation/i,PenTool],[/media|promotion/i,Megaphone]
];
const disciplines:Record<string,LucideIcon>={
 "Social & Design":Palette,"Real Estate":Building2,Healthcare:HeartPulse,"Remote Ops":Laptop
};
const badges:Record<string,string>={"Adobe Photoshop":"Ps","Adobe Illustrator":"Ai",Canva:"C"};
const readiness=[CalendarDays,Globe2,Wifi,BadgeCheck];

export function Toolkit({profile,skills,languages}:Pick<PortfolioData,"profile"|"skills"|"languages">){
 const [filter,setFilter]=useState("All");
 const visible=skills.filter(s=>filter==="All"||s.category===filter);
 return <div id="readiness">
  <h3>Skills &amp; tools</h3>
  <div className="lineFilters">{["All",...new Set(skills.map(s=>s.category))].map(f=>{
   const Icon=disciplines[f]||LayoutGrid;
   return <button key={f} aria-pressed={filter===f} onClick={()=>setFilter(f)}><Icon/>{f}</button>
  })}</div>
  <div className="skillWall" key={filter}>
   {visible.map(s=>{
    const Icon=icons.find(([re])=>re.test(s.name))?.[1]||disciplines[s.category]||Globe2;
    return <div key={s.id} data-category={s.category}>
      <span aria-hidden="true" data-logo={badges[s.name]}>{badges[s.name]||<Icon/>}</span>{s.name}
    </div>
   })}
  </div>
  <div className="remote">
   <div>
    <h3>Working remotely</h3>
    <div className="remoteOps">
     <svg aria-hidden="true" viewBox="0 0 180 180" fill="none" stroke="currentColor" strokeWidth="1.6">
      <g transform="rotate(-22 90 90)">
       <circle cx="90" cy="90" r="65" fill="var(--surface)"/>
       {[24,48].map(r=><ellipse key={r} cx="90" cy="90" rx={r} ry="65"/>)}
       <path d="M25 90H155M33 59Q90 79 147 59M33 121Q90 101 147 121M48 40Q90 56 132 40M48 140Q90 124 132 140"/>
      </g>
      <path d="M25 86C-38 178 226 57 144 54" strokeWidth="4"/>
      <path fill="#ff85bf" stroke="none" d="M142 5Q142 32 169 32Q142 32 142 59Q142 32 115 32Q142 32 142 5"/>
      <circle cx="33" cy="118" r="8" fill="#c7f46b"/>
     </svg>
     <div>{profile.remoteReadiness.map((r,i)=>{
      const Icon=readiness[i]||BadgeCheck;
      return <div className="remoteLine" key={r.label}><Icon/><div><strong>{r.label}</strong><p>{r.value}</p></div></div>
     })}</div>
    </div>
   </div>
   {languages.length>0&&<div>
    <h3>Languages</h3>
    <div className="fluency">{languages.map(l=>
     <div key={l.id}>
      <svg aria-hidden="true" viewBox="0 0 100 100">
       <circle cx="50" cy="50" r="43" stroke="var(--border)"/>
       <circle pathLength="100" cx="50" cy="50" r="43" stroke="currentColor" strokeLinecap="round" strokeDasharray={l.levelPercent+" 100"} transform="rotate(-90 50 50)"/>
       <text x="50" y="60" textAnchor="middle">{({Amharic:"አ",English:"Aa",Arabic:"ع"} as Record<string,string>)[l.name]||l.name.slice(0,2)}</text>
      </svg>
      <strong>{l.name}</strong><p>{l.proficiency}</p>
     </div>)}</div>
   </div>}
  </div>
 </div>
}