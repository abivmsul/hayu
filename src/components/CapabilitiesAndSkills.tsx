"use client";

import {Toolkit} from "./Toolkit";
import {useState} from "react";
import type {
  PortfolioLanguage,
  PortfolioProfile,
  PortfolioService,
  PortfolioSkill,
} from "@/lib/portfolio-db";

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
 const [active,setActive]=useState(0);

 const service=services[active];
 return <section id="capabilities">
  <div className="spread">
   <h2>Creative <em>services</em></h2>
   <div className="services">
    <div>{services.map((s,i)=><button key={s.id} aria-pressed={i===active} onClick={()=>setActive(i)}>
      <small>{String(i+1).padStart(2,"0")}</small>{s.title.split(" → ")[0]}<span>↗</span>
    </button>)}</div>
    {service&&<div className="serviceBody" aria-live="polite" key={service.id}>
     <h3>{service.title.split(" → ").pop()}</h3>
     <p>{service.description}</p>
     <ul>{service.points.map(p=><li key={p}>{p}</li>)}</ul>
     <a href="#contact">Discuss a project ↗</a>
    </div>}
   </div>
   <Toolkit profile={profile} skills={skills} languages={languages}/>
  </div>
 </section>
}
