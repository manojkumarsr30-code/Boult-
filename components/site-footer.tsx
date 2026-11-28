"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

type FooterSectionId = "explore" | "business-tools" | "get-in-touch";

function FooterSection({
  id,
  title,
  expanded,
  onToggle,
  children,
}: {
  id: FooterSectionId;
  title: string;
  expanded: boolean;
  onToggle: () => void;
  children: ReactNode;
}) {
  return (
    <section className={`footer-column footer-accordion${id === "get-in-touch" ? " footer-support" : ""}`}>
      <h3>
        <span className="footer-desktop-heading">{title}</span>
        <button
          className="footer-accordion-trigger"
          type="button"
          aria-expanded={expanded}
          aria-controls={`footer-${id}-panel`}
          onClick={onToggle}
        >
          {title}
          <span className="footer-accordion-indicator" aria-hidden="true" />
        </button>
      </h3>
      <div
        className={`footer-accordion-panel${expanded ? " is-open" : ""}`}
        id={`footer-${id}-panel`}
      >
        <div className="footer-accordion-content">{children}</div>
      </div>
    </section>
  );
}

function BrandMark() {
  return <Image className="brand-emblem" src="/assets/images/boult-logo.jpeg" alt="" width={512} height={512} />;
}

export function SiteFooter() {
  const [expandedSections, setExpandedSections] = useState<Record<FooterSectionId, boolean>>({
    explore: false,
    "business-tools": false,
    "get-in-touch": false,
  });
  const toggleSection = (section: FooterSectionId) => {
    setExpandedSections((current) => ({ ...current, [section]: !current[section] }));
  };

  return (
    <footer className="site-footer">
      <div className="page-width footer-main">
        <div className="footer-brand-col">
          <Link className="brand brand-footer" href="/" aria-label="BOULT home">
            <BrandMark />
            <span className="brand-wordmark"><strong>BOULT</strong><small>BUSINESS SYSTEMS</small></span>
          </Link>
          <p>Business, in motion.<br />A thoughtful workspace for billing, stock and the work that connects them.</p>
          
        </div>
        <FooterSection
          id="explore"
          title="Explore"
          expanded={expandedSections.explore}
          onToggle={() => toggleSection("explore")}
        >
          <Link href="/">Home</Link>
          <Link href="/about">About Us</Link>
          <Link href="/industries">Industries</Link>
          <Link href="/solutions">Solutions</Link>
          <Link href="/features">Features</Link>
          <Link href="/compare">Compare</Link>
          <Link href="/resources">Resources</Link>
          <Link href="/book-demo">Book a Demo</Link>
        </FooterSection>
        <FooterSection
          id="business-tools"
          title="Business Tools"
          expanded={expandedSections["business-tools"]}
          onToggle={() => toggleSection("business-tools")}
        >
          <Link href="/solutions/sell-bill">Billing &amp; invoicing</Link>
          <Link href="/solutions/accounts">Accounts &amp; expenses</Link>
          <Link href="/solutions/manage-stock">Inventory</Link>
          <Link href="/solutions/sell-bill">Point of sale</Link>
          <Link href="/solutions/tax">GST &amp; reports</Link>
        </FooterSection>
        <FooterSection
          id="get-in-touch"
          title="Get in Touch"
          expanded={expandedSections["get-in-touch"]}
          onToggle={() => toggleSection("get-in-touch")}
        >
          <p>Share your business requirements with us, and our team will get in touch with you shortly.</p>
          <Link className="footer-contact-link footer-mobile-contact" href="/support">Talk to the BOULT team </Link>
          
        </FooterSection>
      </div>
      <div className="footer-bottom page-width">
        <span className="footer-copyright">© 2026 BOULT Business System</span>
        <div>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/">Back to home </Link>
        </div>
        <span className="footer-location">INDIA · BUILT FOR BUSINESS</span>
      </div>
    </footer>
  );
}
