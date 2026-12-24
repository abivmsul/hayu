import Link from "next/link";
import { ArrowUp, Settings2 } from "lucide-react";
import { SocialLinks } from "./SocialLinks";
import type { PortfolioProfile } from "@/lib/portfolio-db";

export function Footer({profile}:{profile:PortfolioProfile}){
 return <footer className="signature">
  <div>
   <a href="#top" className="brand"><img src="/hm.svg" width="42" alt=""/>{profile.name}</a>
   <small>© {new Date().getFullYear()}</small>
   <SocialLinks profile={profile}/>
   <Link href="/admin" aria-label="Studio" title="Studio"><Settings2 size={19}/></Link>
   <a href="#top" aria-label="Back to top" className="up"><ArrowUp size={20}/></a>
  </div>
 </footer>
}