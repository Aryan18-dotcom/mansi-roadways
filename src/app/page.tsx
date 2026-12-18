import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, MapPin, ShieldCheck, Truck, Warehouse } from "lucide-react";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { TruckBento } from "@/components/TruckBento";
import { Reveal } from "@/components/Reveal";
import { services, legacy } from "@/data/content";
import { siteConfig } from "@/lib/site";

export const metadata:Metadata={title:"Goods Transport in Ahmedabad | Ahmedabad to Vadodara, Vapi & India",description:"Mansi Roadways is an Ahmedabad-based industrial goods transport company. Enquire about Ahmedabad to Vadodara (Baroda), Vapi, Narol and pan-India flatbed truck transportation.",alternates:{canonical:"/"}};

const faqSchema={"@context":"https://schema.org","@type":"FAQPage",mainEntity:[{"@type":"Question",name:"Do you provide goods transport from Ahmedabad to Vadodara or Baroda?",acceptedAnswer:{"@type":"Answer",text:"Yes. We accept enquiries for 12-wheel and 16-wheel truck transport between Ahmedabad and Vadodara (also known as Baroda), including intermediate locations. Vehicle and schedule availability are confirmed for each requirement."}},{"@type":"Question",name:"Can I book goods transport from Ahmedabad to Vapi?",acceptedAnswer:{"@type":"Answer",text:"You can send us an Ahmedabad to Vapi goods transport enquiry with your cargo, pickup, delivery and preferred schedule. We confirm suitable vehicle availability and terms directly."}},{"@type":"Question",name:"Do you serve Narol and other Ahmedabad industrial areas?",acceptedAnswer:{"@type":"Answer",text:"Mansi Roadways is based in Aslali, Ahmedabad. We welcome industrial transport enquiries from Narol and other Ahmedabad industrial areas; pickup feasibility is confirmed for each load."}},{"@type":"Question",name:"Can you arrange a truck through another fleet owner?",acceptedAnswer:{"@type":"Answer",text:"When a suitable vehicle is unavailable in our own fleet, we may coordinate with an independent fleet owner. This is a direct, enquiry-led arrangement—not an instant online truck marketplace."}},{"@type":"Question",name:"What information should I share for a transport quote?",acceptedAnswer:{"@type":"Answer",text:"Share pickup and delivery locations, cargo description, approximate weight and dimensions, loading requirements and your preferred date. This helps us assess the transport requirement."}}]};

const officeAddress = "WHHW+HC4, Radhe Business Empire, Aslali, 382427";
const officeMapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(officeAddress)}`;
const officeMapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(officeAddress)}&output=embed`;

const quickFacts = [
  { icon: Truck, title: "12 & 16-wheel trucks", detail: "25-tonne capacity options" },
  { icon: Warehouse, title: "Flatbed transportation", detail: "Pan-India cargo enquiries" },
  { icon: MapPin, title: "Ahmedabad-based", detail: "Aslali · Gujarat" },
  { icon: ShieldCheck, title: "Family-run since 1989", detail: "Three generations of experience" },
];

export default function Home() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(faqSchema)}}/>
    <section className="home-hero relative isolate overflow-hidden text-white">
      <Image src="https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=2400&q=90" alt="Heavy goods truck travelling on an Indian highway" fill priority sizes="100vw" className="home-hero-image" />
      <div className="home-hero-shade" />
      <div className="home-hero-inner relative z-10 mx-auto w-full">
        <Reveal className="hero-label"><span className="status-dot"/> AHMEDABAD, GUJARAT <span className="label-divider"/> FAMILY-OWNED SINCE 1989</Reveal>
        <Reveal delay={0.08}><h1>Industrial goods<br/><span>transportation.</span></h1></Reveal>
        <Reveal delay={0.16}><p className="hero-description">Mansi Roadways moves factory goods, machinery and heavy cargo with truck transport from Ahmedabad to Vadodara, Vapi and across India.</p></Reveal>
        <Reveal delay={0.22} className="hero-actions"><WhatsAppLink message="Hello Mansi Roadways, I need an industrial goods transport quote. My pickup, destination and cargo details are:"/><Link href="/fleet" className="button button-glass">Explore our fleet <ArrowUpRight size={16}/></Link></Reveal>
        <div className="hero-footnote"><span>INDUSTRIAL & COMMERCIAL FREIGHT</span><span>AHMEDABAD · VADODARA · VAPI · PAN-INDIA</span></div>
      </div>
      <div className="hero-side-mark">MANSI ROADWAYS <b>—</b> MR/1989</div>
    </section>

    <section className="trust-strip grid rounded-2xl bg-white shadow-xl" aria-label="Mansi Roadways at a glance">{quickFacts.map(({icon:Icon,title,detail})=><div className="trust-item" key={title}><span className="trust-icon"><Icon size={18}/></span><div><strong>{title}</strong><small>{detail}</small></div></div>)}</section>

    <section className="section-pad intro-clean" id="about">
      <div className="section-kicker"><span>01</span> WHO WE ARE</div>
      <div className="intro-clean-grid"><Reveal><h2>Transport that<br/>keeps <em>industry</em><br/>moving.</h2></Reveal><div className="intro-copy"><p className="intro-lead">Mansi Roadways is a family-owned goods transportation business based in Aslali, Ahmedabad.</p><p>We work with factories, manufacturers, suppliers and businesses that need dependable road transport for industrial goods, factory equipment, machinery and heavy cargo. Our regular routes connect Ahmedabad with Vadodara (Baroda) and Vapi, while flatbed requirements can be discussed for destinations across India. We also welcome industrial goods transport enquiries from Narol and nearby Ahmedabad industrial areas.</p><Link href="/about" className="text-link">Our family story <ArrowUpRight size={16}/></Link></div></div>
    </section>

    <section className="routes-cards section-pad">
      <div className="section-heading-row"><div><div className="section-kicker"><span>02</span> WHERE WE OPERATE</div><h2>Routes built around<br/><em>your cargo.</em></h2></div><p>Based in Ahmedabad, Gujarat, we support industrial transport requirements across key Gujarat corridors and pan-India flatbed movements.</p></div>
      <div className="route-card-grid">
        <article className="route-card route-card-main"><span className="route-card-tag">REGULAR TRUCK ROUTES</span><div className="route-stops"><b>Ahmedabad</b><i/><b>Vadodara</b><i/><b>Vapi</b></div><p>12-wheel and 16-wheel truck enquiries, including intermediate locations along the corridor.</p><Link href="/contact" className="text-link">Enquire about this route <ArrowUpRight size={15}/></Link></article>
        <article className="route-card route-card-dark"><span className="route-card-tag">FLATBED TRANSPORT</span><h3>Across<br/><em>India.</em></h3><p>Discuss machinery, industrial equipment and oversized cargo transportation with our team.</p><Link href="/contact" className="text-link">Discuss a flatbed load <ArrowUpRight size={15}/></Link></article>
      </div>
      <div className="area-link-row"><span>EXPLORE SERVICE AREAS</span><Link href="/locations/ahmedabad">Ahmedabad <ArrowUpRight size={14}/></Link><Link href="/locations/ahmedabad-to-vadodara">Vadodara / Baroda <ArrowUpRight size={14}/></Link><Link href="/locations/ahmedabad-to-vapi">Vapi <ArrowUpRight size={14}/></Link><Link href="/locations/narol">Narol <ArrowUpRight size={14}/></Link></div>
    </section>

    <section className="fleet-section section-pad fleet-refresh">
      <div className="section-heading-row"><div><div className="section-kicker section-kicker-light"><span>03</span> VEHICLES & CAPABILITIES</div><h2>Choose the right<br/><em>truck type.</em></h2></div><p>Explore the vehicle categories we work with. Select a card to see what each option is suited for.</p></div>
      <TruckBento/>
    </section>

    <section className="section-pad services-clean">
      <div className="section-heading-row"><div><div className="section-kicker"><span>04</span> WHAT WE TRANSPORT</div><h2>Industrial cargo.<br/><em>Handled with care.</em></h2></div><p>Business-to-business goods transportation for factories, industrial suppliers, manufacturers and project requirements.</p></div>
      <div className="service-pill-grid grid gap-3">{services.slice(0,6).map(([n,title,description])=><Link href="/services" className="service-pill" key={n}><span>{n}</span><div><h3>{title}</h3><p>{description}</p></div><ArrowUpRight size={17}/></Link>)}</div>
      <p className="scope-note">Our focus is industrial and commercial freight. We do not offer household shifting services.</p>
    </section>

    <section className="partner-panel section-pad"><div className="partner-panel-copy"><div className="section-kicker section-kicker-light"><span>05</span> PARTNER FLEET COORDINATION</div><h2>Need a vehicle<br/>beyond our <em>own fleet?</em></h2><p>If a suitable vehicle is not available in our own fleet, we can coordinate with an independent fleet owner for eligible requirements. Availability, vehicle details and commercial terms are confirmed directly for each enquiry.</p><Link href="/services" className="button button-light">How coordination works <ArrowRight size={16}/></Link></div><div className="partner-panel-image"><Image src="https://images.unsplash.com/photo-1566933293069-b55c7f326dd4?auto=format&fit=crop&w=1400&q=85" alt="Commercial goods truck on a road" fill sizes="(max-width: 800px) 100vw, 45vw"/></div></section>

    <section className="section-pad legacy-clean"><div className="legacy-heading"><div className="section-kicker"><span>06</span> OUR JOURNEY</div><h2>Family roots.<br/><em>Forward motion.</em></h2><p>Since 1989, the business has moved forward through the commitment of three generations.</p></div><div className="legacy-cards">{legacy.map(item=><Reveal className="legacy-card" key={item.year}><span>{item.year}</span><small>{item.label}</small><h3>{item.title}</h3><p>{item.body}</p></Reveal>)}</div></section>

    <section className="office-location section-pad" aria-labelledby="office-location-title">
      <div className="section-heading-row"><div><div className="section-kicker"><span>07</span> FIND OUR OFFICE</div><h2 id="office-location-title">Visit us in<br/><em>Aslali.</em></h2></div><p>Our Ahmedabad office is located at Radhe Business Empire. Use the map to plan your visit.</p></div>
      <div className="office-location-card">
        <div className="office-location-details"><span className="office-location-icon"><MapPin size={19}/></span><span className="route-card-tag">MANSI ROADWAYS · AHMEDABAD</span><h3>Radhe Business Empire</h3><p>{officeAddress}</p><p className="office-location-city">{siteConfig.address.addressLocality}, {siteConfig.address.addressRegion}, India</p><Link href={officeMapUrl} target="_blank" rel="noopener noreferrer" className="button button-primary">Get directions <ArrowUpRight size={16}/></Link></div>
        <iframe className="office-location-map" src={officeMapEmbedUrl} title="Map showing Mansi Roadways at Radhe Business Empire, Aslali" loading="lazy" referrerPolicy="no-referrer-when-downgrade"/>
      </div>
    </section>

    <section className="faq-section section-pad">
      <div className="section-heading-row"><div><div className="section-kicker"><span>08</span> QUICK ANSWERS</div><h2>Transport questions,<br/><em>answered.</em></h2></div><p>Useful details before you enquire about an industrial goods transport requirement.</p></div>
      <div className="faq-list">
        <details><summary>Do you provide goods transport from Ahmedabad to Vadodara or Baroda?</summary><p>Yes. We accept enquiries for 12-wheel and 16-wheel truck transport between Ahmedabad and Vadodara (also known as Baroda), including intermediate locations. Vehicle and schedule availability are confirmed for each requirement.</p></details>
        <details><summary>Can I book goods transport from Ahmedabad to Vapi?</summary><p>You can send us an Ahmedabad to Vapi goods transport enquiry with your cargo, pickup, delivery and preferred schedule. We confirm suitable vehicle availability and terms directly.</p></details>
        <details><summary>Do you serve Narol and other Ahmedabad industrial areas?</summary><p>Mansi Roadways is based in Aslali, Ahmedabad. We welcome industrial transport enquiries from Narol and other Ahmedabad industrial areas; pickup feasibility is confirmed for each load.</p></details>
        <details><summary>Can you arrange a truck through another fleet owner?</summary><p>When a suitable vehicle is unavailable in our own fleet, we may coordinate with an independent fleet owner. This is a direct, enquiry-led arrangement—not an instant online truck marketplace.</p></details>
        <details><summary>What information should I share for a transport quote?</summary><p>Share pickup and delivery locations, cargo description, approximate weight and dimensions, loading requirements and your preferred date. This helps us assess the transport requirement.</p></details>
      </div>
    </section>

    <section className="contact-banner section-pad"><div><div className="section-kicker section-kicker-light"><span>09</span> START A TRANSPORT ENQUIRY</div><h2>Have goods<br/>to <em>move?</em></h2><p>Share your pickup, destination, cargo type, approximate weight and preferred date. Our team will get back to you.</p></div><div className="contact-banner-action"><WhatsAppLink message="Hello Mansi Roadways, I would like a transport quote. Pickup location: Destination: Cargo type: Approx. weight: Preferred date:"/><span>Speak with our team on WhatsApp</span></div></section>
  </>;
}
