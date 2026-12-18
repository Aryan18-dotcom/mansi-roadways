"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check, Truck } from "lucide-react";
import { trucks } from "@/data/content";

export function TruckBento(){
  const [active,setActive]=useState(0);
  const selected=trucks[active];
  return <div className="interactive-bento rounded-2xl shadow-2xl">
    <div className="bento-tabs" role="tablist" aria-label="Select truck category">
      {trucks.map((truck,index)=><button key={truck.number} type="button" role="tab" aria-selected={active===index} className={`bento-tab rounded-xl transition-all duration-200 ${active===index?"is-active":""}`} onClick={()=>setActive(index)}><span>{truck.number}</span>{truck.title}<ArrowUpRight size={15}/></button>)}
    </div>
    <div className="bento-feature-grid">
      <motion.div className="bento-feature-image" layout key={selected.image} initial={{opacity:.5,scale:1.015}} animate={{opacity:1,scale:1}} transition={{duration:.35}}>
        <Image src={selected.image} alt={selected.alt} fill sizes="(max-width:850px) 100vw, 58vw" priority={active===0}/>
        <div className="bento-image-shade"/><span className="bento-image-index">{selected.number} / 03 — VEHICLE CATEGORY</span><span className="bento-image-caption">MANSI ROADWAYS <b>·</b> FLEET</span>
      </motion.div>
      <div className="bento-feature-copy">
        <AnimatePresence mode="wait"><motion.div key={selected.number} initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}} transition={{duration:.22}}>
          <span className="bento-capacity"><Truck size={15}/>{selected.capacity}</span><h3>{selected.title}</h3><p>{selected.desc}</p><div className="bento-route-label">TYPICAL COVERAGE</div><p className="bento-route-text">{selected.route}</p><Link href="/contact" className="button button-primary bento-enquire">Enquire about this vehicle <ArrowUpRight size={16}/></Link>
        </motion.div></AnimatePresence>
        <div className="bento-pagination">{trucks.map((truck,index)=><button key={truck.number} aria-label={`Show ${truck.title}`} aria-pressed={active===index} onClick={()=>setActive(index)} className={active===index?"active":""}/>)}</div>
      </div>
    </div>
    <div className="bento-foot"><span><Check size={14}/> VEHICLE AVAILABILITY CONFIRMED ON ENQUIRY</span><Link href="/fleet">View fleet details <ArrowUpRight size={14}/></Link></div>
  </div>;
}
