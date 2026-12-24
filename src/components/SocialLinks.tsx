import {Facebook,Instagram,Linkedin,Youtube,Globe,Mail} from "lucide-react";
import type {PortfolioProfile} from "@/lib/portfolio-db";

function WhatsApp(){
 return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
  <path d="M3 21l1.4-5A9.5 9.5 0 1 1 8 19.6Z"/>
  <path stroke="none" fill="currentColor" d="M8 6.8q-2 1.5-.6 4.4 2.1 4.4 7 5.6 2.4.4 2.9-2.1l-3-1.6-1.3 1.3q-2.3-1.1-3.4-3.3l1.2-1.4-1.4-3Z"/>
 </svg>
}
function TikTok(){
 return <svg viewBox="0 0 24 24" fill="currentColor"><path d="M13 2h3a5 5 0 0 0 5 5v3a8 8 0 0 1-5-1.75V16a6.5 6.5 0 1 1-7-6.48v3A3.5 3.5 0 1 0 13 16Z"/></svg>
}
function XLogo(){
 return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 3h5l13 18h-5zM3 21l7.4-8.1M14 9l6-6"/></svg>
}
function Behance(){return <b>Bē</b>}
export const channels=[
 ["whatsappUrl","WhatsApp",WhatsApp],["linkedinUrl","LinkedIn",Linkedin],
 ["instagramUrl","Instagram",Instagram],["facebookUrl","Facebook",Facebook],
 ["tiktokUrl","TikTok",TikTok],["youtubeUrl","YouTube",Youtube],
 ["xUrl","X",XLogo],["behanceUrl","Behance",Behance],
 ["websiteUrl","Website",Globe],["contactEmail","Email",Mail]
] as const;

export function SocialLinks({profile}:{profile:PortfolioProfile}){
 return <div className="socials">{channels.map(([key,label,Icon])=>{
  const value=profile[key];
  if(!value)return null;
  const email=key==="contactEmail";
  return <a key={key} href={email?"mailto:"+value:value} target={email?undefined:"_blank"} rel="noreferrer"
   title={email?value:label} aria-label={label}><Icon/></a>
 })}</div>
}