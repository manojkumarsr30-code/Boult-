"use client";

import { useEffect, useRef, type ReactNode } from "react";

export type MarketingCardMotionStyle = "industries" | "solutions" | "features" | "resources";

export function MarketingCardMotion({
  motionStyle,
  children,
}: {
  motionStyle: MarketingCardMotionStyle;
  children: ReactNode;
}) {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const cards = Array.from(grid.querySelectorAll<HTMLElement>(".marketing-card.has-image"));
    if (!cards.length) return;

    grid.classList.add("is-ready");
    const revealCard = (card: HTMLElement) => card.classList.add("is-visible");

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      cards.forEach(revealCard);
      return () => grid.classList.remove("is-ready");
    }

    const observer = new IntersectionObserver((entries, activeObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        activeObserver.unobserve(entry.target);
      });
    }, { threshold: 0.14 });

    cards.forEach((card) => observer.observe(card));

    return () => {
      observer.disconnect();
      grid.classList.remove("is-ready");
      cards.forEach((card) => card.classList.remove("is-visible"));
    };
  }, []);

  return (
    <div
      ref={gridRef}
      className={`marketing-card-grid marketing-card-motion marketing-card-motion-${motionStyle}`}
    >
      {children}
    </div>
  );
}
