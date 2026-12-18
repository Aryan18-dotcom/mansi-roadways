import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight, MapPin } from "lucide-react";
import { WhatsAppLink } from "@/components/WhatsAppLink";

export function LocationLanding({label,title,description,details,coverage,faq}:{label:string;title:ReactNode;description:string;details:string[];coverage:string;faq:{q:string;a:string}[]}){
 return <>
  <section className="page-hero dark-hero location-hero"><span className="eyebrow"><MapPin size={13}/> MANSI ROADWAYS / {label}</span><h1>{title}</h1><p>{description}</p><WhatsAppLink message={`Hello Mansi Roadways, I have a goods transport enquiry for ${label}. Pickup: Destination: Cargo: Approx. weight: Preferred date:`}/></section>
  <section className="section-pad location-content"><div className="section-kicker"><span>GOODS TRANSPORT</span> / INDUSTRIAL & COMMERCIAL</div><div className="location-content-grid"><div><h2>Industrial transport<br/><em>that gets moving.</em></h2><p>{description}</p><p>{coverage}</p></div><div className="location-info-card rounded-2xl bg-white shadow-lg"><h3>Transport options</h3><ul><li>12-wheel trucks — stated 25-tonne capacity</li><li>16-wheel trucks — stated 25-tonne capacity</li><li>Flatbed truck enquiries for suitable cargo</li><li>Partner fleet owner coordination, subject to availability</li></ul><p>Vehicle availability, route suitability and pricing are confirmed directly for each requirement.</p><Link href="/fleet" className="text-link">Explore vehicle categories <ArrowUpRight size={15}/></Link></div></div>
   <div className="location-detail-grid grid gap-3">{details.map((d,i)=><article key={i}><span>0{i+1}</span><p>{d}</p></article>)}</div>
  </section>
  <section className="section-pad location-faq"><div className="section-kicker">BEFORE YOU ENQUIRE</div><h2>Frequently asked<br/><em>questions.</em></h2><div className="faq-list">{faq.map(item=><details key={item.q}><summary>{item.q}</summary><p>{item.a}</p></details>)}</div><WhatsAppLink message={`Hello Mansi Roadways, please help me with a goods transport quote for ${label}. Pickup: Destination: Cargo details: Approx. weight:`}/></section>
 </>;
}
