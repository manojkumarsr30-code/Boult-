import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Check, ChevronRight } from "lucide-react";
import { BusinessPhoto } from "@/components/business-photo";
import { MarketingCardMotion, type MarketingCardMotionStyle } from "@/components/marketing-card-motion";

export type MarketingCard = {
  title: string;
  description: string;
  href?: string;
  icon?: LucideIcon;
  image?: {
    src: string;
    alt: string;
  };
  visual?: ReactNode;
};

export type MarketingPageProps = {
  eyebrow: string;
  title: string;
  description: string;
  highlights: string[];
  cards: MarketingCard[];
  ctaLabel?: string;
  ctaHref?: string;
};

export function MarketingPage({
  eyebrow,
  title,
  description,
  highlights,
  cards,
  ctaLabel = "Book a demo",
  ctaHref = "/book-demo",
  cardMotion,
}: MarketingPageProps & { cardMotion?: MarketingCardMotionStyle }) {
  const cardElements = cards.map(({ title: cardTitle, description: cardDescription, href, icon: Icon, image }, index) => {
    const imageMotionClass = cardMotion && image && index < 3
      ? ` marketing-image-motion-${cardMotion}-0${index + 1}`
      : "";
    const content = image ? (
      <>
        <BusinessPhoto className={`marketing-card-photo${imageMotionClass}`} src={image.src} alt={image.alt} sizes="(max-width: 600px) 100vw, (max-width: 820px) 50vw, 33vw" />
        <div className="marketing-card-body">
          <span className="marketing-card-number">0{index + 1}</span>
          <h3>{cardTitle}</h3>
          <p>{cardDescription}</p>
          {href && <span className="marketing-card-link">Explore <ArrowUpRight size={14} aria-hidden="true" /></span>}
        </div>
      </>
    ) : (
      <>
        <span className="marketing-card-number">0{index + 1}</span>
        <span className="marketing-card-icon">{Icon ? <Icon size={20} strokeWidth={1.6} aria-hidden="true" /> : <ChevronRight size={20} strokeWidth={1.6} aria-hidden="true" />}</span>
        <h3>{cardTitle}</h3>
        <p>{cardDescription}</p>
        {href && <span className="marketing-card-link">Explore <ArrowUpRight size={14} aria-hidden="true" /> </span>}
      </>
    );
    return href ? (
      <Link className={`marketing-card${image ? " has-image" : ""}`} href={href} key={cardTitle}>{content}</Link>
    ) : (
      <article className={`marketing-card${image ? " has-image" : ""}`} key={cardTitle}>{content}</article>
    );
  });

  return (
    <main className="marketing-page" id="main">
      <section className="marketing-hero section-dark">
        <div className="page-width marketing-hero-grid">
          <div className="marketing-hero-copy">
            <p className="eyebrow eyebrow-light"><span className="eyebrow-line" /> {eyebrow}</p>
            <h1>{title}</h1>
            <p className="marketing-lede">{description}</p>
            <div className="marketing-actions">
              <Link className="button button-primary" href={ctaHref}>{ctaLabel}<ArrowUpRight size={15} aria-hidden="true" /></Link>
              <Link className="button button-ghost" href="/features">Explore features<ArrowRight size={15} aria-hidden="true" /></Link>
            </div>
          </div>
          <div className="marketing-summary" aria-label="BOULT workspace highlights">
            <div className="marketing-summary-heading">
              <span className="menu-icon">B</span>
              <span><small>BOULT WORKSPACE</small><b>One connected view</b></span>
              <span className="marketing-summary-status">IN VIEW</span>
            </div>
            {highlights.map((highlight, index) => (
              <div className="marketing-summary-row" key={highlight}>
                <span className="marketing-summary-index">0{index + 1}</span>
                <span>{highlight}</span>
                <Check size={15} aria-hidden="true" />
              </div>
            ))}
            <p className="marketing-summary-note">Illustrative interface · No live business data</p>
          </div>
        </div>
        <div className="marketing-hero-rule" aria-hidden="true" />
      </section>

      <section className="marketing-content page-width">
        <div className="marketing-section-heading">
          <div>
            <p className="eyebrow"><span className="eyebrow-line" /> A CLOSER LOOK</p>
            <h2>Made to keep the everyday in view.</h2>
          </div>
          <p>Explore the parts of a business workflow that BOULT brings together. This concept uses illustrative content and has no connected services.</p>
        </div>
        {cardMotion ? (
          <MarketingCardMotion motionStyle={cardMotion}>{cardElements}</MarketingCardMotion>
        ) : (
          <div className="marketing-card-grid">{cardElements}</div>
        )}
      </section>

      <section className="marketing-bottom section-dark">
        <div className="page-width marketing-bottom-inner">
          <div>
            <p className="eyebrow eyebrow-light"><span className="eyebrow-line" /> BUSINESS, IN MOTION</p>
            <h2>Bring your next business day into focus.</h2>
            <p>Explore a frontend sample of how billing, stock and business activity can sit side by side.</p>
          </div>
          <Link className="button button-primary" href={ctaHref}>{ctaLabel}<ArrowUpRight size={15} aria-hidden="true" /></Link>
        </div>
      </section>
    </main>
  );
}
