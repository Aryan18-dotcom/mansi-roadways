import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, MapPin, ShieldCheck, Truck, Warehouse } from "lucide-react";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { TruckBento } from "@/components/TruckBento";
import { Reveal } from "@/components/Reveal";
import { legacy } from "@/data/content";
import { siteConfig } from "@/lib/site";

export const metadata:Metadata={title:"Goods Transport in Ahmedabad | Ahmedabad to Vadodara, Vapi & India",description:"Mansi Roadways is an Ahmedabad-based industrial goods transport company. Enquire about Ahmedabad to Vadodara (Baroda), Vapi, Narol and pan-India ODC truck transportation.",alternates:{canonical:"/"}};

const faqSchema={"@context":"https://schema.org","@type":"FAQPage",mainEntity:[{"@type":"Question",name:"Do you provide goods transport from Ahmedabad to Vadodara or Baroda?",acceptedAnswer:{"@type":"Answer",text:"Yes. We accept enquiries for 12-wheel and 16-wheel truck transport between Ahmedabad and Vadodara (also known as Baroda), including intermediate locations. Vehicle and schedule availability are confirmed for each requirement."}},{"@type":"Question",name:"Can I book goods transport from Ahmedabad to Vapi?",acceptedAnswer:{"@type":"Answer",text:"You can send us an Ahmedabad to Vapi goods transport enquiry with your cargo, pickup, delivery and preferred schedule. We confirm suitable vehicle availability and terms directly."}},{"@type":"Question",name:"Do you serve Narol and other Ahmedabad industrial areas?",acceptedAnswer:{"@type":"Answer",text:"Mansi Roadways is based in Aslali, Ahmedabad. We welcome industrial transport enquiries from Narol and other Ahmedabad industrial areas; pickup feasibility is confirmed for each load."}},{"@type":"Question",name:"Can you arrange a truck through another fleet owner?",acceptedAnswer:{"@type":"Answer",text:"When a suitable vehicle is unavailable in our own fleet, we may coordinate with an independent fleet owner. This is a direct, enquiry-led arrangement—not an instant online truck marketplace."}},{"@type":"Question",name:"What information should I share for a transport quote?",acceptedAnswer:{"@type":"Answer",text:"Share pickup and delivery locations, cargo description, approximate weight and dimensions, loading requirements and your preferred date. This helps us assess the transport requirement."}}]};

const officeAddress = "WHHW+HC4, Radhe Business Empire, Aslali, 382427";
const officeMapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(officeAddress)}`;
const officeMapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(officeAddress)}&output=embed`;

const quickFacts = [
  { icon: Truck, title: "12 & 16-wheel trucks", detail: "25-tonne capacity options" },
  { icon: Warehouse, title: "ODC transportation", detail: "Pan-India cargo enquiries" },
  { icon: MapPin, title: "Ahmedabad-based", detail: "Aslali · Gujarat" },
  { icon: ShieldCheck, title: "Family-run since 1989", detail: "Three generations of experience" },
];

const serviceHighlights = [
  { title: "Industrial freight", detail: "Factory supplies and construction materials.", image: "/images/industrial-warehouse.webp", alt: "Organized freight and goods in an industrial warehouse" },
  { title: "Machinery & heavy cargo", detail: "Factory equipment, machinery and oversized loads.", image: "/images/factory-machinery.webp", alt: "Industrial machinery inside a factory" },
  { title: "ODC transport", detail: "Pan-India freight with partner fleet coordination.", image: "/images/flatbed-odc-truck.webp", alt: "ODC truck transporting commercial cargo" },
];

export default function Home() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(faqSchema)}}/>
    <section className="home-hero relative isolate overflow-hidden text-white">
      <Image src="/images/hero-highway-truck.webp" alt="Heavy goods truck travelling on an Indian highway" fill priority sizes="100vw" className="home-hero-image" />
      <div className="home-hero-shade" />
      <div className="home-hero-inner relative z-10 mx-auto w-full">
        <Reveal className="hero-label"><span className="status-dot"/> AHMEDABAD, GUJARAT <span className="label-divider"/> FAMILY-OWNED SINCE 1989</Reveal>
        <Reveal delay={0.08}><h1>Industrial goods<br/><span>transportation.</span></h1></Reveal>
        <Reveal delay={0.16}><p className="hero-description">Truck transport from Ahmedabad to Vadodara, Vapi and across India.</p></Reveal>
        <Reveal delay={0.22} className="hero-actions"><WhatsAppLink message="Hello Mansi Roadways, I need an industrial goods transport quote. My pickup, destination and cargo details are:"/><Link href="/fleet" className="button button-glass">Explore our fleet <ArrowUpRight size={16}/></Link></Reveal>
      </div>
      <div className="hero-side-mark">MANSI ROADWAYS <b>—</b> MR/1989</div>
    </section>

    <section className="trust-strip grid rounded-2xl bg-white shadow-xl" aria-label="Mansi Roadways at a glance">{quickFacts.map(({icon:Icon,title,detail})=><div className="trust-item" key={title}><span className="trust-icon"><Icon size={18}/></span><div><strong>{title}</strong><small>{detail}</small></div></div>)}</section>

    <section className="section-pad intro-clean" id="about">
      <div className="section-kicker"><span>01</span> WHO WE ARE</div>
      <div className="intro-clean-grid"><Reveal><h2>Transport that<br/>keeps <em>industry</em><br/>moving.</h2></Reveal><div className="intro-copy"><p className="intro-lead">Family-owned since 1989, Mansi Roadways provides industrial goods transport from Aslali, Ahmedabad.</p><Link href="/about" className="text-link">Our family story <ArrowUpRight size={16}/></Link></div></div>
    </section>

    <section className="routes-cards section-pad">
      <div className="section-heading-row"><div><div className="section-kicker"><span>02</span> WHERE WE OPERATE</div><h2>Routes built around<br/><em>your cargo.</em></h2></div><p>Local, Gujarat-corridor and pan-India freight enquiries.</p></div>
      <div className="route-card-grid">
        <article className="route-card route-card-main"><span className="route-card-tag">REGULAR TRUCK ROUTES</span><div className="route-stops"><b>Ahmedabad</b><i/><b>Vadodara</b><i/><b>Vapi</b></div><p>12 & 16-wheel options · 25-tonne capacity.</p><Link href="/contact" className="text-link">Enquire about this route <ArrowUpRight size={15}/></Link></article>
        <article className="route-card route-card-dark"><span className="route-card-tag">ODC TRANSPORT</span><h3>Across<br/><em>India.</em></h3><p>Machinery and oversized cargo.</p><Link href="/contact" className="text-link">Discuss a ODC load <ArrowUpRight size={15}/></Link></article>
      </div>
      <div className="area-link-row"><span>EXPLORE SERVICE AREAS</span><Link href="/locations/ahmedabad">Ahmedabad <ArrowUpRight size={14}/></Link><Link href="/locations/ahmedabad-to-vadodara">Vadodara / Baroda <ArrowUpRight size={14}/></Link><Link href="/locations/ahmedabad-to-vapi">Vapi <ArrowUpRight size={14}/></Link><Link href="/locations/narol">Narol <ArrowUpRight size={14}/></Link></div>
    </section>

    <section className="fleet-section section-pad fleet-refresh">
      <div className="section-heading-row"><div><div className="section-kicker section-kicker-light"><span>03</span> VEHICLES & CAPABILITIES</div><h2>Choose the right<br/><em>truck type.</em></h2></div><p>12-wheel, 16-wheel and ODC truck options.</p></div>
      <TruckBento/>
    </section>

    <section className="section-pad services-clean">
      <div className="section-heading-row"><div><div className="section-kicker"><span>04</span> WHAT WE TRANSPORT</div><h2>Industrial cargo.<br/><em>Handled with care.</em></h2></div><p>Freight, factory machinery and project loads.</p></div>
      <div className="service-image-grid">{serviceHighlights.map(({title,detail,image,alt})=><Link href="/services" className="service-image-card" key={title}><Image src={image} alt={alt} fill sizes="(max-width: 700px) 90vw, 33vw"/><span className="service-image-shade"/><span className="service-image-tag">MANSI ROADWAYS · FREIGHT</span><span className="service-image-copy"><span><strong>{title}</strong><small>{detail}</small></span><ArrowUpRight size={19}/></span></Link>)}</div>
      <p className="scope-note">Industrial and commercial freight only.</p>
    </section>

    <section className="partner-panel section-pad"><div className="partner-panel-copy"><div className="section-kicker section-kicker-light"><span>05</span> PARTNER FLEET COORDINATION</div><h2>Need a vehicle<br/>beyond our <em>own fleet?</em></h2><p>If our fleet cannot meet a requirement, we may coordinate with a partner. Availability and terms are confirmed per enquiry.</p><Link href="/services" className="button button-light">How coordination works <ArrowRight size={16}/></Link></div><div className="partner-panel-image"><Image src="/images/partner-fleet-coordination.webp" alt="Partner fleet truck" fill sizes="(max-width: 800px) 100vw, 45vw"/></div></section>

    <section className="section-pad legacy-clean"><div className="legacy-heading"><div className="section-kicker"><span>06</span> OUR JOURNEY</div><h2>Family roots.<br/><em>Forward motion.</em></h2><p>Family-run goods transport since 1989.</p></div><div className="legacy-cards">{legacy.map(item=><Reveal className="legacy-card" key={item.year}><span>{item.year}</span><small>{item.label}</small><h3>{item.title}</h3></Reveal>)}</div></section>

    <section className="office-location section-pad" aria-labelledby="office-location-title">
      <div className="section-heading-row"><div><div className="section-kicker"><span>07</span> FIND OUR OFFICE</div><h2 id="office-location-title">Visit us in<br/><em>Aslali.</em></h2></div><p>Radhe Business Empire, Aslali, Ahmedabad.</p></div>
      <div className="office-location-card">
        <div className="office-location-details"><span className="office-location-icon"><MapPin size={19}/></span><span className="route-card-tag">MANSI ROADWAYS · AHMEDABAD</span><h3>Radhe Business Empire</h3><p>{officeAddress}</p><p className="office-location-city">{siteConfig.address.addressLocality}, {siteConfig.address.addressRegion}, India</p><Link href={officeMapUrl} target="_blank" rel="noopener noreferrer" className="button button-primary">Get directions <ArrowUpRight size={16}/></Link></div>
        <iframe className="office-location-map" src={officeMapEmbedUrl} title="Map showing Mansi Roadways at Radhe Business Empire, Aslali" loading="lazy" referrerPolicy="no-referrer-when-downgrade"/>
      </div>
    </section>

    <section className="faq-section section-pad">
      <div className="section-heading-row"><div><div className="section-kicker"><span>08</span> QUICK ANSWERS</div><h2>Transport questions,<br/><em>answered.</em></h2></div><p>Clear answers about routes, vehicles and enquiries.</p></div>
      <div className="faq-list">
        <details><summary>Do you provide goods transport from Ahmedabad to Vadodara or Baroda?</summary><p>Yes. We accept enquiries for 12-wheel and 16-wheel truck transport between Ahmedabad and Vadodara (also known as Baroda), including intermediate locations. Vehicle and schedule availability are confirmed for each requirement.</p></details>
        <details><summary>Can I book goods transport from Ahmedabad to Vapi?</summary><p>You can send us an Ahmedabad to Vapi goods transport enquiry with your cargo, pickup, delivery and preferred schedule. We confirm suitable vehicle availability and terms directly.</p></details>
        <details><summary>Do you serve Narol and other Ahmedabad industrial areas?</summary><p>Mansi Roadways is based in Aslali, Ahmedabad. We welcome industrial transport enquiries from Narol and other Ahmedabad industrial areas; pickup feasibility is confirmed for each load.</p></details>
        <details><summary>Can you arrange a truck through another fleet owner?</summary><p>When a suitable vehicle is unavailable in our own fleet, we may coordinate with an independent fleet owner. This is a direct, enquiry-led arrangement—not an instant online truck marketplace.</p></details>
        <details><summary>What information should I share for a transport quote?</summary><p>Share pickup and delivery locations, cargo description, approximate weight and dimensions, loading requirements and your preferred date. This helps us assess the transport requirement.</p></details>
      </div>
    </section>

    <section className="contact-banner section-pad"><div><div className="section-kicker section-kicker-light"><span>09</span> START A TRANSPORT ENQUIRY</div><h2>Have goods<br/>to <em>move?</em></h2><p>Share your cargo, route and preferred date.</p></div><div className="contact-banner-action"><WhatsAppLink message="Hello Mansi Roadways, I would like a transport quote. Pickup location: Destination: Cargo type: Approx. weight: Preferred date:"/><span>Speak with our team on WhatsApp</span></div></section>
  </>;
}
