/**
 * SOSANYA STYLE REMINDER — Business buyers need professional clarity, not consumer-only browsing.
 * Make the project enquiry simple, credible, and tailored to volume orders.
 */

import { ArrowRight, BriefcaseBusiness, Building2, CalendarDays, ClipboardList, MessageCircle, Ruler, Truck } from "lucide-react";
import { Layout } from "@/components/SiteChrome";
import { assets, whatsapp } from "@/lib/site-data";

const businessUses = [
  { icon: Building2, title: "Offices & reception", text: "Seating and furniture that meets a workplace with a finished, welcoming impression." },
  { icon: BriefcaseBusiness, title: "Hospitality & events", text: "Chairs, upholstered seating and coordinated pieces for customer-facing spaces." },
  { icon: ClipboardList, title: "Projects & institutions", text: "Planned furnishing support for schools, worship spaces, developers and bulk requirements." },
];

export default function Business() {
  return (
    <Layout>
      <section className="page-hero page-hero--business"><div className="site-container page-hero__inner"><p className="eyebrow eyebrow--light">Business & bulk orders</p><h1>Furniture that<br /><em>works as hard</em> as you do.</h1><p>For projects, offices, hospitality and institutional spaces, Sosanya gives your order a clear path from brief to finished delivery.</p><a className="button button--cream" href={whatsapp("Hello Sosanya Upholsteries, I would like to discuss a business or bulk furniture order.")} target="_blank" rel="noreferrer"><MessageCircle size={18} /> Discuss a project</a></div></section>
      <section className="business-proof"><div className="site-container business-proof__grid"><div className="business-proof__image"><img src={assets.dining} alt="Completed dining furniture in a real home" /></div><div><p className="eyebrow eyebrow--purple">Built around your brief</p><h2>A reliable furniture partner for the spaces you are responsible for.</h2><p>When many people will use the furniture, the details matter: dimensions, materials, the finished look, the delivery plan and who needs to approve what. Our process begins there.</p><div className="business-points"><span><Ruler size={18} /> Brief-led planning</span><span><CalendarDays size={18} /> Clear project conversation</span><span><Truck size={18} /> Delivery coordination</span></div></div></div></section>
      <section className="media-proof media-proof--dark media-proof--portrait"><div className="site-container media-proof__grid"><div className="media-proof__copy"><p className="eyebrow eyebrow--light">Ready for delivery</p><h2>Handled for the<br /><em>journey ahead.</em></h2><p>Project furniture needs a delivery plan, not an afterthought. This is real Sosanya footage of a finished white-and-gold set protected and prepared to leave the workshop.</p><a className="text-action text-action--light" href={whatsapp("Hello Sosanya Upholsteries, I would like to discuss delivery planning for a business or bulk furniture order.")} target="_blank" rel="noreferrer">Discuss delivery planning <ArrowRight size={18} /></a></div><figure className="media-proof__media"><video src={assets.deliveryReady} poster={assets.deliveryReadyPoster} controls muted playsInline preload="metadata" aria-label="Finished white and gold furniture set protected and ready for delivery" /><figcaption>Workshop archive · Ready for delivery</figcaption></figure></div></section>
      <section className="business-uses"><div className="site-container"><div className="section-heading"><p className="eyebrow">Who this is for</p><h2>From one reception desk<br />to a fuller furnishing brief.</h2></div><div className="business-uses__grid">{businessUses.map(({ icon: Icon, title, text }, index) => <article key={title}><span>0{index + 1}</span><Icon size={29} /><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="project-brief"><div className="site-container project-brief__inner"><div><p className="eyebrow eyebrow--light">Make your first message useful</p><h2>What to include in a project enquiry.</h2><p>A concise brief saves time and lets us answer more precisely.</p></div><ol><li><b>01</b><span>Type of space and the furniture required</span></li><li><b>02</b><span>Approximate quantity or room count</span></li><li><b>03</b><span>Dimensions, photographs or a layout if available</span></li><li><b>04</b><span>Target timing and delivery location</span></li></ol><a className="button button--cream" href={whatsapp("Hello Sosanya Upholsteries, I would like a business / bulk furniture quote. Here is my project brief:")} target="_blank" rel="noreferrer">Send a project brief <ArrowRight size={18} /></a></div></section>
    </Layout>
  );
}
