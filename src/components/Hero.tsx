"use client";
import {useState,useRef,useEffect} from "react";
import {ArrowDownRight,Play,Pause,X,ChevronLeft,ChevronRight} from "lucide-react";
import type {PortfolioProfile,PortfolioProject,PortfolioMediaAsset} from "@/lib/portfolio-db";
import {Player} from "./Player";

export function Hero({profile,projects,video}:{profile:PortfolioProfile;projects:PortfolioProject[];video?:PortfolioMediaAsset}){
 const dialog=useRef<HTMLDialogElement>(null);
 const [open,setOpen]=useState(false);
 const [index,setIndex]=useState(0);
 const [playing,setPlaying]=useState(false);
 const [first,...last]=profile.name.split(" ");
 useEffect(()=>{
   if(!playing)return;
   const timer=setInterval(()=>setIndex(i=>(i+1)%projects.length),3200);
   return ()=>clearInterval(timer);
 },[playing,projects.length]);
 return <section id="top" className="hero">
  <div className="intro">
   <p className="status"><i/>{profile.availability}</p>
   <h1>{first}<svg viewBox="0 0 80 80" aria-hidden="true">{[0,45,90,135].map(a=><path key={a} d="M40 1V79" stroke="currentColor" strokeWidth="15" transform={"rotate("+a+" 40 40)"}/>)}</svg><br/>
    <em>{last.join(" ")}<svg viewBox="0 0 300 25" aria-hidden="true"><path d="M3 22Q117 -6 294 10Q190 6 92 22" stroke="currentColor" strokeWidth="4" strokeLinecap="round" fill="none"/></svg></em>
   </h1>
   <p className="lead">Social media manager &amp; visual designer based in {profile.location}. I turn brand stories into campaigns, short videos and scroll-stopping visuals.</p>
   <div className="actions">
    <a className="pill" href="#work">View my work <ArrowDownRight size={20}/></a>
    {(video||projects.length>0)&&<button onClick={()=>{setIndex(0);setOpen(true);setPlaying(!video);dialog.current?.showModal()}}><Play size={16} fill="currentColor"/>{video?"Watch video":"Play highlights"}</button>}
   </div>
  </div>
  <img className="collage" src="/images/social.webp" fetchPriority="high" alt="Paper collage of a phone, chrome star and social reactions"/>
  <dialog ref={dialog} aria-label="Portfolio highlights" onClose={()=>{setPlaying(false);setOpen(false)}}>
   <button className="close" aria-label="Close" onClick={()=>dialog.current?.close()}><X/></button>
   {open && (video?<><Player asset={video} autoPlay/><a className="block p-4" href={video.url} target="_blank" rel="noreferrer">Open original ↗</a></>:<>
    <img className="max-h-[68dvh] w-full object-contain" src={projects[index].image} alt={projects[index].imageAlt}/>
    <div className="flex items-center gap-2 p-4"><strong className="mr-auto text-sm">{projects[index].title}</strong>
     <button aria-label="Previous" onClick={()=>setIndex((index+projects.length-1)%projects.length)}><ChevronLeft/></button>
     <button aria-label={playing?"Pause":"Play"} onClick={()=>setPlaying(!playing)}>{playing?<Pause/>:<Play/>}</button>
     <button aria-label="Next" onClick={()=>setIndex((index+1)%projects.length)}><ChevronRight/></button>
    </div></>)}
  </dialog>
 </section>
}