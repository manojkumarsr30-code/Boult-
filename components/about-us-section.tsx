"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  Award,
  ChartNoAxesCombined,
  Compass,
  Cpu,
  Handshake,
  ReceiptText,
  Scale,
  Sparkles,
  Target,
  UsersRound,
} from "lucide-react";
import { BusinessPhoto } from "@/components/business-photo";

const strengths = [
  {
    icon: ReceiptText,
    title: "Everyday work, together",
    description: "Billing, stock, purchases and accounts sit within one connected business workspace.",
    image: {
      src: "/assets/images/about-strength-everyday-work.webp",
      alt: "Colleagues collaborating around laptops at a shared table",
    },
  },
  {
    icon: Compass,
    title: "A clearer next step",
    description: "Keep useful details close to the work, so it is easier to see what needs attention.",
    image: {
      src: "/assets/images/about-strength-clear-next-step.webp",
      alt: "A business operations dashboard open on a laptop",
    },
  },
  {
    icon: UsersRound,
    title: "Made for real routines",
    description: "Explore familiar workflows for retail, wholesale, food and dining, and service teams.",
    image: {
      src: "/assets/images/about-strength-real-routines.webp",
      alt: "A shop owner helping a customer at checkout",
    },
  },
];

const values = [
  { icon: Award, title: "Quality", description: "Thoughtful details in every workflow." },
  { icon: Handshake, title: "Trust", description: "Clear information, without the noise." },
  { icon: Cpu, title: "Innovation", description: "Useful ideas grounded in daily work." },
  { icon: Scale, title: "Integrity", description: "Straightforward about what we offer." },
  { icon: UsersRound, title: "Customer focus", description: "Built around the people doing the work." },
];

export function AboutUsSection() {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <section className="about-us-section" aria-label="About BOULT Business Systems">
      <div className="page-width about-us-inner">
        <motion.section className="about-block about-intro" aria-labelledby="about-intro-title" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.08 }} transition={{ duration: 0.5, ease: "easeOut" }}>
          <div className="about-intro-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> ABOUT BOULT</p>
            <h2 id="about-intro-title">A clearer way to keep business moving.</h2>
            <p>
              BOULT Business Systems brings billing, inventory, sales, purchases and accounts
              into one considered workspace. It is designed to make the everyday moving parts
              of a business easier to follow, all in one place.
            </p>
            <span className="about-intro-note">One connected view of the work that keeps business in motion.</span>
          </div>
          <div className="about-intro-visual">
            <BusinessPhoto
              src="/assets/images/home-why-business-team.webp"
              alt="A team working together around a table"
              className="about-team-photo"
              sizes="(max-width: 820px) 100vw, 48vw"
            />
            <div className="about-photo-caption">
              <span className="about-caption-mark" aria-hidden="true"><ChartNoAxesCombined size={17} /></span>
              <span><b>Business, in motion.</b><small>Everyday work, brought together.</small></span>
            </div>
          </div>
        </motion.section>

        <motion.section className="about-block about-story" aria-labelledby="about-story-title" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.08 }} transition={{ duration: 0.5, ease: "easeOut" }}>
          <div className="about-story-heading">
            <p className="eyebrow"><span className="eyebrow-line" /> OUR STORY</p>
            <h2 id="about-story-title">The work was already connected.</h2>
          </div>
          <div className="about-story-content">
            <p className="about-story-lede">
              A sale touches stock. An invoice connects to a payment. Small details shape
              bigger decisions. BOULT starts with that simple idea: business tools should
              reflect how the work actually fits together.
            </p>
            <ol className="about-story-steps">
              <li><span>01</span><div><h3>Start with the everyday</h3><p>Make the familiar tasks of billing, selling and keeping records easier to follow.</p></div></li>
              <li><span>02</span><div><h3>Bring the details together</h3><p>Keep items, purchases, customers and payments in the same business picture.</p></div></li>
              <li><span>03</span><div><h3>Make room for perspective</h3><p>Put reports and activity alongside the day-to-day, ready to inform the next decision.</p></div></li>
            </ol>
          </div>
        </motion.section>

        <motion.section className="about-block about-purpose" aria-labelledby="about-purpose-title" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.08 }} transition={{ duration: 0.5, ease: "easeOut" }}>
          <div className="about-purpose-heading">
            <p className="eyebrow"><span className="eyebrow-line" /> OUR MISSION &amp; VISION</p>
            <h2 id="about-purpose-title">Useful today. Ready for what’s next.</h2>
          </div>
          <div className="about-purpose-grid">
            <article className="about-purpose-card">
              <span className="about-purpose-icon"><Target size={20} aria-hidden="true" /></span>
              <p className="about-card-kicker">OUR MISSION</p>
              <h3>Make everyday business easier to see and manage.</h3>
              <p>Bring essential workflows into a clear, connected space that helps people stay close to their work.</p>
            </article>
            <article className="about-purpose-card about-purpose-card-dark">
              <span className="about-purpose-icon"><Sparkles size={20} aria-hidden="true" /></span>
              <p className="about-card-kicker">OUR VISION</p>
              <h3>A more considered way to run a business.</h3>
              <p>Help businesses move forward with a better view of the details, routines and decisions that shape each day.</p>
            </article>
          </div>
        </motion.section>

        <motion.section className="about-block about-strengths" aria-labelledby="about-strengths-title" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.08 }} transition={{ duration: 0.5, ease: "easeOut" }}>
          <div className="about-strengths-heading">
            <div>
              <p className="eyebrow"><span className="eyebrow-line" /> WHY CHOOSE BOULT</p>
              <h2 id="about-strengths-title">Less scattered. More in sync.</h2>
            </div>
          </div>
          <div className="about-strength-grid">
            {strengths.map(({ icon: Icon, title, description, image }, index) => (
              <article className="about-strength" key={title}>
                <BusinessPhoto
                  src={image.src}
                  alt={image.alt}
                  className="about-strength-photo"
                  sizes="(max-width: 600px) 100vw, (max-width: 820px) 33vw, 25vw"
                />
                <span className="about-strength-icon"><Icon size={20} strokeWidth={1.7} aria-hidden="true" /></span>
                <span className="about-strength-number">0{index + 1}</span>
                <h3>{title}</h3>
                <p>{description}</p>
                <span className="about-strength-rule" aria-hidden="true" />
              </article>
            ))}
          </div>
        </motion.section>

        <motion.section className="about-block about-values" aria-labelledby="about-values-title" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.08 }} transition={{ duration: 0.5, ease: "easeOut" }}>
          <div className="about-values-heading">
            <p className="eyebrow"><span className="eyebrow-line" /> OUR CORE VALUES</p>
            <h2 id="about-values-title">Good work starts with good principles.</h2>
          </div>
          <div className="about-values-list">
            {values.map(({ icon: Icon, title, description }, index) => {
              const entrance = [
                { opacity: 0, y: 18, rotateX: 9, scale: 0.97 },
                { opacity: 0, y: 14, scale: 0.94 },
                { opacity: 0, x: -16, y: 12 },
                { opacity: 0, x: 18, scale: 0.97 },
                { opacity: 0, y: 22, scale: 0.92 },
              ][index];

              return (
                <motion.article
                  className={`about-value about-value-${index + 1}`}
                  key={title}
                  initial={reduceMotion ? false : entrance}
                  whileInView={reduceMotion ? undefined : { opacity: 1, x: 0, y: 0, rotateX: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.55, delay: reduceMotion ? 0 : index * 0.07, ease: "easeOut" }}
                  style={{ transformStyle: "preserve-3d" }}
                >
                  <span className="about-value-icon"><Icon size={21} strokeWidth={1.8} aria-hidden="true" /></span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </motion.article>
              );
            })}
          </div>
        </motion.section>

      </div>
    </section>
  );
}
