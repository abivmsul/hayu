"use client";
import { useState } from "react";
import type { PortfolioMediaAsset } from "@/lib/portfolio-db";

export function embedFor(url:string){
 try{
  const u=new URL(url);
  const host=u.hostname.replace(/^(www|m)\./,"");
  const [,first,second]=u.pathname.split("/");
  const id=host==="youtu.be"?first:host==="youtube.com"?
    (first==="watch"?u.searchParams.get("v"):["shorts","embed","live"].includes(first)?second:null):null;
  if(id && /^[\w-]{11}$/.test(id))return {src:"https://www.youtube-nocookie.com/embed/"+id,portrait:first==="shorts",poster:"https://i.ytimg.com/vi/"+id+"/hqdefault.jpg"};
  if(host==="vimeo.com" && /^\d+$/.test(first))return {src:"https://player.vimeo.com/video/"+first,portrait:false};
  if(host==="instagram.com" && ["reel","p"].includes(first) && /^[\w-]+$/.test(second))return {src:"https://www.instagram.com/"+first+"/"+second+"/embed/",portrait:true};
  const tik=host==="tiktok.com" && u.pathname.match(/\/video\/(\d+)/);
  if(tik)return {src:"https://www.tiktok.com/player/v1/"+tik[1],portrait:true};
 }catch{}
}

export function Player({asset,preview=false,autoPlay=false}:{asset:PortfolioMediaAsset;preview?:boolean;autoPlay?:boolean}){
 const [failed,setFailed]=useState(false);
 const embed=embedFor(asset.url);
 if(preview && (embed||failed))return embed?.poster?<img alt="" src={embed.poster} className="size-full object-contain"/>:<div className="size-full bg-gradient-to-tr from-purple-700 to-pink-400"/>;
 if(failed)return <a className="block bg-black p-6 text-center text-white underline" target="_blank" rel="noreferrer" href={asset.url}>Open video on original site ↗</a>;
 if(embed)return <iframe title={asset.title} src={embed.src} loading="lazy" allow="fullscreen; picture-in-picture; encrypted-media" allowFullScreen className={embed.portrait?"mx-auto aspect-[9/16] h-[68dvh] max-w-full":"aspect-video w-full max-h-[70dvh]"}/>;
 return <video src={asset.url} aria-label={asset.title} muted={preview} controls={!preview} preload="metadata" autoPlay={autoPlay} playsInline onError={()=>setFailed(true)} className={preview?"size-full object-contain":"max-h-[70dvh] w-full bg-black object-contain"}/>;
}