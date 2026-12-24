export function PlatformMarquee({items}:{items:string[]}){
 return <section aria-label="Disciplines" className="tape">
  <div className="animate-marquee">{[...items,...items].map((item,i)=>
    <span key={i} aria-hidden={i>=items.length}><b>✳</b>{item}</span>)}</div>
 </section>
}