"use client";
import {useState} from "react";
import {Languages,Trash2,Plus,Check} from "lucide-react";
import type {PortfolioLanguage} from "@/lib/portfolio-db";

type Entry=Omit<PortfolioLanguage,"sortOrder">;
const blank:Entry={id:"",name:"",proficiency:"",levelPercent:75};

export function LanguageEditor({items,onUpdate}:{items:PortfolioLanguage[];onUpdate:(items:PortfolioLanguage[])=>void}){
  const [busy,setBusy]=useState(false);
  const [status,setStatus]=useState("");
  const [drafts,setDrafts]=useState<Record<string,Entry>>({});
  const change=(item:Entry)=>setDrafts(prev=>({...prev,[item.id]:item}));
  async function save(item:Entry,remove=false){
    if(remove&&!window.confirm("Remove "+item.name+" from your portfolio?"))return;
    setBusy(true);
    setStatus("");
    try{
      const result=await fetch("/api/languages",{
        method:remove?"DELETE":item.id?"PATCH":"POST",
        headers:{"Content-Type":"application/json"},body:JSON.stringify(item)
      });
      const data=await result.json();
      if(!result.ok){setStatus(data.error);return}
      onUpdate(remove?items.filter(l=>l.id!==item.id):item.id?items.map(l=>l.id===item.id?data:l):[...items,data]);
      setDrafts(prev=>{
        const next={...prev};
        delete next[item.id];
        return next;
      });
      setStatus(remove?"Language removed.":"Language saved.");
    }catch{setStatus("Unable to save. Please try again.")}
    finally{setBusy(false)}
  }
  return <section className="languageEditor lg:col-span-12">
    <h2 className="flex items-center gap-3 text-xl font-bold"><Languages/> Languages</h2>
    <p className="my-3 text-sm text-[var(--ink-muted)]">Adjust the ring and the description shown on your portfolio.</p>
    {[...items,blank].map(original=>{
      const item=drafts[original.id]??original;
      return <form key={original.id} onSubmit={e=>{e.preventDefault();void save(item)}}>
        <label>Language<input required maxLength={60} placeholder="New language" value={item.name} onChange={e=>change({...item,name:e.target.value})}/></label>
        <label>Proficiency<input required maxLength={120} placeholder="e.g. Professional" value={item.proficiency} onChange={e=>change({...item,proficiency:e.target.value})}/></label>
        <label>Level · {item.levelPercent}%<input type="range" min={0} max={100} value={item.levelPercent} onChange={e=>change({...item,levelPercent:+e.target.value})}/></label>
        <div className="flex items-center gap-2">
          <button disabled={busy} className="pill">{item.id?<><Check size={16}/> Save</>:<><Plus size={16}/> Add</>}</button>
          {item.id&&<button disabled={busy} type="button" className="p-2 text-red-500" aria-label={"Remove "+original.name} onClick={()=>save(original,true)}><Trash2 size={18}/></button>}
        </div>
      </form>
    })}
    <p role="status">{status}</p>
  </section>
}