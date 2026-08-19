/**
 * SOSANYA STYLE REMINDER — The investment journey is an atelier partnership brief,
 * not a fundraising flyer: transparent, proof-led, and precise about what remains negotiable.
 */

import { ArrowRight, BadgeCheck, Boxes, Building2, FileCheck2, Handshake, MessageCircle, ShieldCheck, TrendingUp } from "lucide-react";
import { Layout } from "@/components/SiteChrome";
import { assets, whatsapp } from "@/lib/site-data";

const supportAreas = [
  { icon: Boxes, title: "Production equipment", text: "Tools and equipment that can support more capable workshop output." },
  { icon: Building2, title: "Workshop expansion", text: "Practical room to organise work, materials and larger furniture projects." },
  { icon: BadgeCheck, title: "Materials and inventory", text: "Raw materials and stock needed to pursue work with greater continuity." },
  { icon: TrendingUp, title: "Capacity and market reach", text: "Operational improvement, marketing, logistics and access to larger opportunities." },
];

const agreementTopics = [
  "Investment amount and how it will be deployed",
  "The calculation of distributable profit",
  "Investor share and duration of the arrangement",
  "Capital-recovery, reporting and transparency process",
  "Exit or termination terms and the responsibilities of both parties",
];

export default function Investment() {
  const enquiry = whatsapp("Hello Sosanya Ulphosteries, I am interested in the strategic investment opportunity. Please share further information and arrange a conversation.");

  return (
    <Layout>
      <section className="page-hero page-hero--investment">
        <div className="site-container page-hero__inner investment-hero__inner">
          <p className="eyebrow eyebrow--light">Strategic growth partnership</p>
          <h1>An operating workshop,<br /><em>ready for its next chapter.</em></h1>
          <p>Sosanya Ulphosteries and Furniture is opening a structured conversation with a growth partner who can help expand capacity, strengthen operations and pursue larger opportunities.</p>
          <a className="button button--cream" href={enquiry} target="_blank" rel="noreferrer"><MessageCircle size={18} /> Discuss investment opportunity</a>
          <p className="investment-hero__note"><ShieldCheck size={16} /> This page starts a conversation. It does not request or accept money online.</p>
        </div>
      </section>

      <section className="investment-foundation">
        <div className="site-container investment-foundation__grid">
          <figure className="investment-foundation__image"><img src={assets.whiteSectionalInteriorOutcome} alt="Completed white sectional shown in an interior setting" /><figcaption><span>Existing work</span>Completed sectional shown in an interior setting</figcaption></figure>
          <div className="investment-foundation__copy">
            <p className="eyebrow eyebrow--purple">Why partner with Sosanya</p>
            <h2>Grounded locally.<br /><em>Built for a bigger brief.</em></h2>
            <p>Based in Abeokuta, Ogun State, Sosanya already makes and transforms furniture for real spaces. The opportunity is to help an established local workshop increase the practical capacity behind that work.</p>
            <dl className="investment-foundation__facts">
              <div><dt>01</dt><dd><strong>Operating business</strong><span>Existing custom furniture and upholstery work.</span></dd></div>
              <div><dt>02</dt><dd><strong>Local foundation</strong><span>Abeokuta workshop roots and an authentic portfolio of real work.</span></dd></div>
              <div><dt>03</dt><dd><strong>Growth focus</strong><span>More capacity for residential, commercial and institutional opportunities.</span></dd></div>
            </dl>
          </div>
        </div>
      </section>

      <section className="investment-intent">
        <div className="site-container">
          <div className="investment-intent__heading"><div><p className="eyebrow">What investment may support</p><h2>Capacity, not a vague<br /><em>promise.</em></h2></div><p>Capital would be directed through a mutually agreed plan, with the aim of making the workshop more able to take on and deliver the next level of opportunity.</p></div>
          <div className="investment-intent__list">{supportAreas.map(({ icon: Icon, title, text }, index) => <article key={title}><span className="ticket-index">0{index + 1}</span><Icon size={26} /><div><h3>{title}</h3><p>{text}</p></div></article>)}</div>
        </div>
      </section>

      <section className="investment-structure">
        <div className="site-container investment-structure__grid">
          <div className="investment-structure__proposal"><p className="eyebrow eyebrow--light">Current proposal for discussion</p><p className="investment-structure__share">60<span>%</span></p><h2>Proposed investor<br /><em>profit share.</em></h2></div>
          <div className="investment-structure__copy"><p>The 60% investor profit share is a <strong>proposed starting point for qualified discussions</strong>. It is not an unconditional or indefinite promise of company profits, a guaranteed return, or a substitute for a formal agreement.</p><div className="investment-structure__rule"><FileCheck2 size={22} /><span>Any arrangement will be documented before capital is committed.</span></div></div>
        </div>
      </section>

      <section className="investment-terms">
        <div className="site-container investment-terms__grid">
          <div><p className="eyebrow eyebrow--purple">The agreement matters</p><h2>Clear terms<br /><em>before commitment.</em></h2><p>A formal investment or partnership agreement should define the practical and financial responsibilities that protect both parties.</p></div>
          <ol>{agreementTopics.map((topic, index) => <li key={topic}><b>0{index + 1}</b><span>{topic}</span></li>)}</ol>
        </div>
      </section>

      <section className="investment-fit">
        <div className="site-container investment-fit__grid"><div><p className="eyebrow">Who we are looking for</p><h2>A growth partner who brings<br /><em>more than capital.</em></h2></div><div><Handshake size={32} /><p>Sosanya is looking for strategic investors and growth partners who can provide capital and may also bring business connections, market access, operating expertise or other useful resources that can accelerate thoughtful expansion.</p></div></div>
      </section>

      <section className="investment-contact">
        <div className="site-container investment-contact__inner"><div><p className="eyebrow eyebrow--light">Interested in the opportunity?</p><h2>Start with a considered<br /><em>conversation.</em></h2><p>Request further information and discuss whether the opportunity is a fit. No payment or transfer is requested through this website.</p></div><a className="button button--cream" href={enquiry} target="_blank" rel="noreferrer">Discuss investment opportunity <ArrowRight size={18} /></a></div>
      </section>
    </Layout>
  );
}
