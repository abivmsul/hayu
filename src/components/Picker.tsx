"use client";
import { Children, isValidElement, useId, useLayoutEffect, useRef, useState, type ReactNode, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import { Check, ChevronDown } from "lucide-react";

interface Props {
  id?: string;
  "aria-label"?: string;
  className?: string;
  children: ReactNode;
  value: string;
  onChange: (event:{target:{value:string}})=>void;
}

export function Picker({value,onChange,children,id,className,"aria-label":label}:Props) {
  const listId=useId();
  const trigger=useRef<HTMLButtonElement>(null);
  const menu=useRef<HTMLDivElement>(null);
  const search=useRef({term:"",time:0});
  const [active,setActive]=useState(-1);
  const [style,setStyle]=useState<CSSProperties>({});
  const options=Children.toArray(children).flatMap(child=>{
    if(!isValidElement<{children:ReactNode;value?:string}>(child))return [];
    const text=Children.toArray(child.props.children).join("").trim();
    return [{text,value:child.props.value??text}];
  });
  const selected=Math.max(0,options.findIndex(o=>o.value===value));
  const open=active>=0;
  function choose(i:number){
    onChange({target:{value:options[i].value}});
    setActive(-1);
    trigger.current?.focus({preventScroll:true});
  }
  useLayoutEffect(()=>{
    if(!open)return;
    function position(){
      const box=trigger.current!.getBoundingClientRect();
      const below=innerHeight-box.bottom-16;
      const above=box.top-16;
      const up=below<265 && above>below;
      const width=Math.min(innerWidth-24,Math.max(box.width,235));
      setStyle({width,left:Math.max(12,Math.min(box.left,innerWidth-width-12)),
        maxHeight:Math.min(310,up?above:below),
        ...(up?{bottom:innerHeight-box.top+7}:{top:box.bottom+7})});
    }
    function outside(e:Event){
      const node=e.target as Node;
      if(!trigger.current?.contains(node)&&!menu.current?.contains(node))setActive(-1);
    }
    position();
    document.addEventListener("pointerdown",outside);
    document.addEventListener("focusin",outside);
    window.addEventListener("resize",position);
    window.addEventListener("scroll",position,true);
    return ()=>{
      document.removeEventListener("pointerdown",outside);
      document.removeEventListener("focusin",outside);
      window.removeEventListener("resize",position);
      window.removeEventListener("scroll",position,true);
    };
  },[open]);
  useLayoutEffect(()=>{
    const list=menu.current;
    const item=list?.children[active] as HTMLElement;
    if(!list||!item)return;
    if(item.offsetTop<list.scrollTop)list.scrollTop=item.offsetTop;
    else if(item.offsetTop+item.offsetHeight>list.scrollTop+list.clientHeight)
      list.scrollTop=item.offsetTop+item.offsetHeight-list.clientHeight;
  },[active,style.maxHeight]);
  return <>
    <button type="button" id={id} ref={trigger} role="combobox" aria-label={label}
      aria-expanded={open} aria-controls={open?listId:undefined} aria-haspopup="listbox"
      aria-activedescendant={open?listId+active:undefined}
      className={"picker "+(className||"")} onClick={()=>setActive(open?-1:selected)}
      onKeyDown={e=>{
        const key=e.key;
        if(key==="Tab"){setActive(-1);return}
        if(key==="Escape"&&open){e.stopPropagation();e.preventDefault();setActive(-1);return}
        if(key==="Enter"||key===" "){
          e.preventDefault();
          if(open)choose(active);else setActive(selected);
        }else if(["Home","End","ArrowDown","ArrowUp"].includes(key)){
          e.preventDefault();
          const next=key==="Home"?0:key==="End"?options.length-1:!open?selected:active+(key==="ArrowDown"?1:-1);
          setActive(Math.min(options.length-1,Math.max(0,next)));
        }else if(key.length===1&&!e.ctrlKey&&!e.metaKey&&!e.altKey){
          const now=Date.now();
          const term=(now-search.current.time<650?search.current.term:"")+key.toLowerCase();
          search.current={term,time:now};
          const match=options.findIndex(o=>o.text.toLowerCase().startsWith(term));
          if(match>=0)setActive(match);
        }
      }}>
      <span>{options[selected]?.text||value}</span><ChevronDown size={18}/>
    </button>
    {open&&createPortal(<div ref={menu} id={listId} role="listbox" aria-label={label||"Options"} style={style}
      className={"pickList"+(id==="contact-type"?" onInk":"")}>
      {options.map((o,i)=><div role="option" id={listId+i} aria-selected={selected===i} data-active={active===i}
        key={i} onMouseDown={e=>e.preventDefault()} onClick={()=>choose(i)}>
        {o.text}{selected===i&&<Check size={16}/>}
      </div>)}
    </div>,document.body)}
  </>
}
