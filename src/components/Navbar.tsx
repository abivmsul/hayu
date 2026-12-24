"use client";
import {useEffect,useState} from "react";
import {ArrowUpRight, House, Layers, Images, BriefcaseBusiness, Sparkles, Send, Moon, Sun} from "lucide-react";
import type {PortfolioProfile} from "@/lib/portfolio-db";

export function Navbar({profile}:{profile:PortfolioProfile}){
 const links=[
  ["top","Home",House],["work","Work",Layers],["studio-gallery","Gallery",Images],
  ["experience","Experience",BriefcaseBusiness],["capabilities","Services",Sparkles],["contact","Contact",Send]
 ] as const;
 const [current,setCurrent]=useState("top");
 useEffect(()=>{
   function update(){
     const threshold=Math.max(115,window.innerHeight*0.32);
     const active=Array.from(document.querySelectorAll("main section[id]"))
       .filter(el=>el.getBoundingClientRect().top<=threshold).pop();
     setCurrent(active?.id || "top");
   }
   update();
   const observer=new ResizeObserver(update);
   document.querySelectorAll("main section").forEach(el=>observer.observe(el));
   window.addEventListener("scroll",update,{passive:true});
   window.addEventListener("resize",update);
   return ()=>{
     observer.disconnect();
     window.removeEventListener("scroll",update);
     window.removeEventListener("resize",update);
   };
 },[]);
 function toggle(){
   const root=document.documentElement;
   root.dataset.theme=root.dataset.theme==="dark"?"light":"dark";
   try{localStorage.theme=root.dataset.theme}catch{}
 }
 return <>
  <header className="mast">
   <div>
    <a href="#top" className="brand"><img width="49" src="/hm.svg" alt="" />{profile.name}</a>
    <nav aria-label="Main">{links.slice(0,-1).map(([id,name])=>
     <a key={id} href={"#"+id} aria-current={current===id?"location":undefined}>{name}</a>)}</nav>
    <button className="theme" onClick={toggle} aria-label="Switch light or dark theme"><Moon size={19}/><Sun size={19}/></button>
    <a href="#contact" className="pill" aria-current={current==="contact"?"location":undefined}>Get in touch <ArrowUpRight size={18}/></a>
   </div>
  </header>
  <nav className="dock" aria-label="Mobile navigation">
   {links.map(([id,name,Icon])=><a key={id} href={"#"+id} aria-current={current===id?"location":undefined}>
    <Icon size={21}/>{id==="experience"?"Career":name}</a>)}
  </nav>
 </>
}