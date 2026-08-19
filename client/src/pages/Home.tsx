"use client";

/**
 * SOSANYA STYLE REMINDER — Atelier journey: choose an intent, see real proof,
 * then move naturally to WhatsApp or a workshop visit. Purple is lacquer, not a gradient.
 */

import { ArrowLeft, ArrowRight, ArrowUpRight, Building2, Check, ChevronRight, House, MapPin, MessageCircle, PackageCheck, RefreshCw, Ruler, ShieldCheck, Sparkles, Truck, Wrench } from "lucide-react";
import { useEffect, useState } from "react";
import Link from "next/link";
import { BeforeAfter } from "@/components/BeforeAfter";
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from "@/components/ui/carousel";
import { Layout } from "@/components/SiteChrome";
import { assets, collections, contacts, serviceAreas, whatsapp } from "@/lib/site-data";

const audienceDoors = [
  { number: "01", title: "Find my furniture", text: "Start with the room, the style, or the piece you have in mind.", href: "/collections", icon: House, cta: "Shop by type" },
  { number: "02", title: "Revive my furniture", text: "Give a tired sofa, chair, or bedframe a new season of comfort.", href: "/transformations", icon: RefreshCw, cta: "See transformations" },
  { number: "03", title: "Package my home", text: "Plan a bedroom, living room, or dining area together—not piece by piece.", href: "/spaces", icon: Sparkles, cta: "Plan my space" },
  { number: "04", title: "Order in bulk", text: "For offices, schools, events, hospitality, and project-based furnishing.", href: "/business", icon: Building2, cta: "Request a quote" },
];

const reviewQuotes = [
  { quote: "I got exactly what I ordered.", name: "Abiodun Dansu", age: "6 months ago" },
  { quote: "The craftsmanship is top-notch, and the customer service is excellent.", name: "Oluyinka Adeleke", age: "2 years ago" },
];

export default function Home() {
  const [reviewCarouselApi, setReviewCarouselApi] = useState<CarouselApi | null>(null);
  const [activeReview, setActiveReview] = useState(0);

  useEffect(() => {
    if (!reviewCarouselApi) return;
    const updateActiveReview = () => {
      setActiveReview(reviewCarouselApi.selectedScrollSnap());
    };
    updateActiveReview();
    reviewCarouselApi.on("select", updateActiveReview);
    return () => {
      reviewCarouselApi.off("select", updateActiveReview);
    };
  }, [reviewCarouselApi]);

  return (
    <Layout>
      <section className="hero">
        <img className="hero__image" src={assets.tealSectional} alt="Custom teal sectional sofa made by Sosanya Upholsteries" />
        <div className="hero__shade" />
        <div className="site-container hero__inner">
          <div className="hero__copy reveal">
            <p className="eyebrow eyebrow--light"><span /> Custom furniture & transformations</p>
            <h1>Make your home<br /><em>feel like yours.</em></h1>
            <p className="hero__description">Custom beds, sofas, chairs and dining sets—plus the skill to turn an old favourite into something worth coming home to.</p>
            <div className="hero__actions">
              <Link className="button button--cream" href="/collections">Browse furniture <ArrowRight size={18} /></Link>
              <Link className="text-action text-action--light" href="/transformations">See what we can revive <ChevronRight size={18} /></Link>
            </div>
          </div>
          <div className="hero__proof reveal reveal--delay">
            <div className="hero__proof-number">4.9<span>/5</span></div>
            <p>Google Business rating<br />from <strong>90 reviews</strong></p>
            <a href={contacts.map} target="_blank" rel="noreferrer">Find the workshop <MapPin size={15} /></a>
          </div>
        </div>
        <div className="hero__footer"><span>Scroll to choose your path</span><div className="hero__scroll-line" /></div>
      </section>

      <section className="choice-section" aria-labelledby="choose-path-title">
        <div className="site-container">
          <div className="section-heading section-heading--row">
            <div><p className="eyebrow">Begin where you are</p><h2 id="choose-path-title">One workshop.<br />Four ways forward.</h2></div>
            <p className="heading-note">Whether you are furnishing a home, rebuilding a room, or replacing a single worn-out chair, there is a clear first step.</p>
          </div>
          <div className="audience-doors">
            {audienceDoors.map(({ number, title, text, href, icon: Icon, cta }) => (
              <Link href={href} className="audience-door" key={title}>
                <div className="audience-door__top"><span>{number}</span><Icon size={22} /></div>
                <h3>{title}</h3><p>{text}</p><span className="audience-door__cta">{cta}<ArrowUpRight size={17} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="review-proof" aria-labelledby="review-proof-title">
        <div className="site-container review-proof__layout">
          <div className="review-proof__intro">
            <p className="eyebrow eyebrow--purple">Chosen with confidence</p>
            <h2 id="review-proof-title">The work should match<br /><em>the conversation.</em></h2>
            <a className="text-action" href={contacts.map} target="_blank" rel="noreferrer">Read all 90 Google reviews <ArrowUpRight size={18} /></a>
          </div>
          <div className="review-proof__quotes review-proof__desktop">
            {reviewQuotes.map((review) => <figure className="review-quote" key={review.name}>
              <span className="review-quote__source">Google review · 5 stars</span>
              <blockquote>“{review.quote}”</blockquote>
              <figcaption>{review.name} <span>· {review.age}</span></figcaption>
            </figure>)}
          </div>
          <div className="review-proof__mobile">
            <Carousel opts={{ loop: true }} setApi={(api) => setReviewCarouselApi(api)} aria-label="Customer reviews">
              <CarouselContent>
                {reviewQuotes.map((review) => <CarouselItem key={review.name}>
                  <figure className="review-quote">
                    <span className="review-quote__source">Google review · 5 stars</span>
                    <blockquote>“{review.quote}”</blockquote>
                    <figcaption>{review.name} <span>· {review.age}</span></figcaption>
                  </figure>
                </CarouselItem>)}
              </CarouselContent>
              <div className="review-carousel__controls">
                <button type="button" onClick={() => reviewCarouselApi?.scrollPrev()} aria-label="Show previous review"><ArrowLeft size={17} /></button>
                <div className="review-carousel__dots" aria-label={`Review ${activeReview + 1} of ${reviewQuotes.length}`}>
                  {reviewQuotes.map((review, index) => <button type="button" aria-label={`Show review ${index + 1}`} aria-current={activeReview === index ? "true" : undefined} className={activeReview === index ? "review-carousel__dot review-carousel__dot--active" : "review-carousel__dot"} key={review.name} onClick={() => reviewCarouselApi?.scrollTo(index)} />)}
                </div>
                <button type="button" onClick={() => reviewCarouselApi?.scrollNext()} aria-label="Show next review"><ArrowRight size={17} /></button>
              </div>
            </Carousel>
          </div>
        </div>
      </section>

      <section className="collection-preview" aria-labelledby="collection-title">
        <div className="site-container">
          <div className="section-heading section-heading--row">
            <div><p className="eyebrow">Shop by type</p><h2 id="collection-title">Start with the piece<br />your space needs.</h2></div>
            <Link href="/collections" className="text-action">View all furniture <ArrowRight size={18} /></Link>
          </div>
          <div className="collections-grid">
            {collections.slice(0, 4).map((item, index) => (
              <Link href={`/collections#${item.id}`} className={`collection-card collection-card--${index + 1}`} key={item.id}>
                <img src={item.image} alt={item.alt} />
                <div className="collection-card__overlay" />
                <div className="collection-card__content"><span className="material-ticket">{item.note}</span><h3>{item.title}</h3><span className="circle-arrow"><ArrowUpRight size={19} /></span></div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="transformation-section" aria-labelledby="transformation-title">
        <div className="site-container transformation-layout">
          <div className="transformation-copy">
            <p className="eyebrow eyebrow--purple">Transformation studio</p>
            <h2 id="transformation-title">Your old sofa<br /><em>still has a future.</em></h2>
            <p>Reupholstery is not a shortcut. It is a tailored process: we assess the frame, discuss the finish, rebuild the comfort, and return a piece you want to keep.</p>
            <ul className="check-list"><li><Check size={17} /> Bring a photo, visit, or message us on WhatsApp.</li><li><Check size={17} /> Get a clear assessment before you decide.</li><li><Check size={17} /> Choose a material and finish that fits your home.</li></ul>
            <Link href="/transformations" className="button button--primary">Explore transformations <ArrowRight size={18} /></Link>
          </div>
          <div className="transformation-visual"><BeforeAfter /><p className="drag-hint">Drag the line to reveal the renewal</p></div>
        </div>
      </section>

      <section className="proof-section">
        <div className="site-container proof-layout">
          <div className="proof-statement"><p className="eyebrow eyebrow--light">The Sosanya standard</p><h2>Comfort is built<br />from what you <em>do not see.</em></h2></div>
          <div className="proof-items">
            <article><Ruler size={26} /><h3>Made for the actual room</h3><p>Share your dimensions or arrange a visit before choosing a design.</p></article>
            <article><ShieldCheck size={26} /><h3>Material-led quality</h3><p>We use quality materials, including Mouka Grey Foam for custom chair seats.</p></article>
            <article><Truck size={26} /><h3>Built, finished, delivered</h3><p>From the workshop to a real home, with service across the region.</p></article>
          </div>
        </div>
      </section>

      <section className="workshop-section" aria-labelledby="workshop-title">
        <div className="site-container workshop-layout">
          <div className="workshop-media"><video src={assets.sectionalBuild} controls muted preload="metadata" aria-label="Sosanya workshop video showing sectional sofa build" /><div className="workshop-media__tag"><Wrench size={17} /> Workshop diary</div></div>
          <div className="workshop-copy"><p className="eyebrow">Work you can follow</p><h2 id="workshop-title">From frame to<br />finished home.</h2><p>Furniture should not arrive as a mystery. Browse the work, watch the process, and ask the practical questions before you order.</p><a className="text-action" href={contacts.facebook} target="_blank" rel="noreferrer">See more real work on Facebook <ArrowUpRight size={18} /></a></div>
        </div>
      </section>

      <section className="visit-cta">
        <div className="site-container visit-cta__inner">
          <div><p className="eyebrow eyebrow--light">The workshop is open</p><h2>Let’s talk about<br />your space.</h2><p>Visit us at No. 22, Progressive Street, Abeokuta—or send a photo and begin from where you are.</p></div>
          <div className="visit-cta__actions"><a className="button button--cream" href={whatsapp("Hello Sosanya Upholsteries, I want to share a photo of my space and get advice.")} target="_blank" rel="noreferrer"><MessageCircle size={18} /> Send a photo on WhatsApp</a><a className="text-action text-action--light" href={contacts.map} target="_blank" rel="noreferrer">Get directions <MapPin size={18} /></a></div>
        </div>
      </section>
    </Layout>
  );
}
