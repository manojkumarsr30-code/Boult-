import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { BusinessPhoto } from "@/components/business-photo";
import type { MarketingCard } from "@/components/marketing-page";

type MarketingLandingPageProps = {
  eyebrow: string;
  title: string;
  description: string;
  heroVisual: ReactNode;
  sectionEyebrow: string;
  sectionTitle: string;
  sectionDescription: string;
  ctaHeading: string;
  ctaDescription: string;
  cards: MarketingCard[];
  cardActionLabel?: string;
  cardColumns?: 3 | 4;
  sectionContent?: ReactNode;
};

export function MarketingLandingPage({
  eyebrow,
  title,
  description,
  heroVisual,
  sectionEyebrow,
  sectionTitle,
  sectionDescription,
  ctaHeading,
  ctaDescription,
  cards,
  cardActionLabel = "Explore",
  cardColumns = 3,
  sectionContent,
}: MarketingLandingPageProps) {
  const cardImageSizes = cardColumns === 4
    ? "(max-width: 600px) 100vw, (max-width: 1100px) 50vw, 25vw"
    : "(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw";

  return (
    <main className="marketing-landing-page" id="main">
      <section className="marketing-landing-hero section-dark">
        <div className="page-width marketing-landing-hero-grid">
          <div className="marketing-landing-copy">
            <p className="eyebrow eyebrow-light"><span className="eyebrow-line" /> {eyebrow}</p>
            <h1>{title}</h1>
            <p className="marketing-landing-lede">{description}</p>
            <div className="marketing-actions">
              <Link className="button button-primary" href="/book-demo">Book a demo<ArrowUpRight size={15} aria-hidden="true" /></Link>
              <Link className="button button-ghost" href="/features">Explore features<ArrowRight size={15} aria-hidden="true" /></Link>
            </div>
          </div>
          <div className="marketing-landing-visual">{heroVisual}</div>
        </div>
        <div className="marketing-hero-rule" aria-hidden="true" />
      </section>

      <section className="marketing-landing-content page-width" aria-label={sectionTitle}>
        <div className="marketing-landing-section-heading">
          <div>
            <p className="eyebrow"><span className="eyebrow-line" /> {sectionEyebrow}</p>
            <h2>{sectionTitle}</h2>
          </div>
          <p>{sectionDescription}</p>
        </div>
        {sectionContent ?? (
          <div className={`marketing-landing-cards marketing-landing-cards-${cardColumns}`}>
            {cards.map(({ title: cardTitle, description: cardDescription, href, icon: Icon, image, visual }, index) => {
              const content = (
                <>
                  {image ? (
                    <BusinessPhoto className="marketing-landing-card-photo" src={image.src} alt={image.alt} sizes={cardImageSizes} />
                  ) : visual ? (
                    <div className="marketing-landing-card-visual">{visual}</div>
                  ) : (
                    <span className="marketing-landing-card-icon">
                      {Icon && <Icon size={20} strokeWidth={1.7} aria-hidden="true" />}
                    </span>
                  )}
                  <div className="marketing-landing-card-body">
                    <span className="marketing-landing-card-number">0{index + 1}</span>
                    <h3>{cardTitle}</h3>
                    <p>{cardDescription}</p>
                    {href && <span className="marketing-landing-card-link">{cardActionLabel}<ArrowUpRight size={14} aria-hidden="true" /></span>}
                  </div>
                </>
              );
              return href ? (
                <Link className={`marketing-landing-card${image ? " has-image" : ""}${visual ? " has-visual" : ""}`} href={href} key={cardTitle}>{content}</Link>
              ) : (
                <article className={`marketing-landing-card${image ? " has-image" : ""}${visual ? " has-visual" : ""}`} key={cardTitle}>{content}</article>
              );
            })}
          </div>
        )}
      </section>

      <section className="marketing-bottom section-dark">
        <div className="page-width marketing-bottom-inner">
          <div>
            <p className="eyebrow eyebrow-light"><span className="eyebrow-line" /> BUSINESS, IN MOTION</p>
            <h2>{ctaHeading}</h2>
            <p>{ctaDescription}</p>
          </div>
          <Link className="button button-primary" href="/book-demo">Book a demo<ArrowUpRight size={15} aria-hidden="true" /></Link>
        </div>
      </section>
    </main>
  );
}
