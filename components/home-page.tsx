"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, X } from "lucide-react";
import { motion } from "framer-motion";
import { HomeSections } from "@/components/home-sections";

type InfoDialogKind = "walkthrough" | "privacy" | "terms";

function InfoDialog({
  kind,
  onClose,
}: {
  kind: InfoDialogKind | null;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (kind && dialog && !dialog.open) dialog.showModal();
    if (!kind && dialog?.open) dialog.close();
    document.body.classList.toggle("dialog-open", kind !== null);
    return () => {
      document.body.classList.remove("dialog-open");
      if (dialog?.open) dialog.close();
    };
  }, [kind]);

  if (!kind) return null;

  const isWalkthrough = kind === "walkthrough";
  return (
    <dialog
      ref={dialogRef}
      className="app-dialog"
      aria-labelledby="dialog-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      onCancel={onClose}
    >
      <div className="dialog-close-form">
        <button className="dialog-close" type="button" aria-label="Close dialog" onClick={onClose}>
          <X size={17} aria-hidden="true" />
        </button>
      </div>
      <motion.div
        className="dialog-content"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
      >
        {isWalkthrough ? (
          <>
            <p className="eyebrow"><span className="eyebrow-line" /> SAMPLE WORKSPACE TOUR</p>
            <h2 id="dialog-title">See the day come together.</h2>
            <p>These fictional records show how billing, stock and account activity could appear in one workspace. No live product data is connected.</p>
            <div className="walkthrough-dialog-art">
              <div><small>SALES TODAY</small><b>₹ 48,260</b></div>
              <div><small>OPEN INVOICES</small><b>12 to review</b></div>
              <div><small>STOCK IN VIEW</small><b>248 items</b></div>
              <div><small>RECENT PAYMENT</small><b>₹ 8,200 recorded</b></div>
            </div>
            <p className="dialog-subnote">Illustrative interface · Example figures are fictional</p>
          </>
        ) : (
          <>
            <p className="eyebrow"><span className="eyebrow-line" /> BOULT SITE PREVIEW</p>
            <h2 id="dialog-title">{kind === "privacy" ? "Privacy information" : "Terms of use"}</h2>
            <p>This static frontend does not collect, store or transmit personal data. Demo and trial forms are visual previews only. Add reviewed legal policies before publishing a production site.</p>
            <p className="dialog-subnote">This message is informational and is not legal advice.</p>
          </>
        )}
        {!isWalkthrough && (
          <Link className="text-link" href="/" onClick={onClose}>
            Return to the homepage <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        )}
      </motion.div>
    </dialog>
  );
}

function useHomeInteractions(setDialogKind: (kind: InfoDialogKind | null) => void) {
  useEffect(() => {
    const removeListeners: Array<() => void> = [];
    const onDocumentClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      const dialogTrigger = event.target.closest<HTMLElement>("[data-dialog]");
      if (dialogTrigger) {
        const kind = dialogTrigger.dataset.dialog;
        if (kind === "walkthrough" || kind === "privacy" || kind === "terms") {
          event.preventDefault();
          setDialogKind(kind);
        }
      }
    };
    document.addEventListener("click", onDocumentClick);

    const tabs = Array.from(document.querySelectorAll<HTMLButtonElement>("[data-tab]"));
    const panels = Array.from(document.querySelectorAll<HTMLElement>("[data-panel]"));
    const activateTab = (tab: HTMLButtonElement, moveFocus = false) => {
      const key = tab.dataset.tab;
      tabs.forEach((item) => {
        const active = item === tab;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-selected", String(active));
        item.tabIndex = active ? 0 : -1;
      });
      panels.forEach((panel) => {
        const active = panel.dataset.panel === key;
        panel.hidden = !active;
        panel.classList.toggle("is-active", active);
      });
      if (moveFocus) tab.focus();
    };
    tabs.forEach((tab, index) => {
      const onTabClick = () => activateTab(tab);
      const onTabKeyDown = (event: KeyboardEvent) => {
        if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
        event.preventDefault();
        const next = event.key === "Home" ? 0
          : event.key === "End" ? tabs.length - 1
            : (index + (event.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
        activateTab(tabs[next], true);
      };
      tab.addEventListener("click", onTabClick);
      tab.addEventListener("keydown", onTabKeyDown);
      removeListeners.push(() => {
        tab.removeEventListener("click", onTabClick);
        tab.removeEventListener("keydown", onTabKeyDown);
      });
    });
    if (tabs.length) activateTab(tabs[0]);

    const cards = Array.from(document.querySelectorAll<HTMLElement>(".story-card"));
    const dots = Array.from(document.querySelectorAll<HTMLButtonElement>(".story-dot"));
    const counter = document.querySelector<HTMLElement>(".story-counter b");
    let activeStory = 0;
    let storyTimer: number | undefined;
    const showStory = (index: number) => {
      if (!cards.length) return;
      activeStory = (index + cards.length) % cards.length;
      cards.forEach((card, i) => card.classList.toggle("is-active", i === activeStory));
      dots.forEach((dot, i) => {
        const active = i === activeStory;
        dot.classList.toggle("is-active", active);
        dot.setAttribute("aria-pressed", String(active));
      });
      if (counter) counter.textContent = String(activeStory + 1).padStart(2, "0");
    };
    const restartStoryTimer = () => {
      window.clearInterval(storyTimer);
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches && cards.length > 1) {
        storyTimer = window.setInterval(() => showStory(activeStory + 1), 6500);
      }
    };
    dots.forEach((dot) => {
      const onDotClick = () => {
        showStory(Number(dot.dataset.story));
        restartStoryTimer();
      };
      dot.addEventListener("click", onDotClick);
      removeListeners.push(() => dot.removeEventListener("click", onDotClick));
    });
    const storyStepButtons = Array.from(document.querySelectorAll<HTMLButtonElement>("[data-story-step]"));
    storyStepButtons.forEach((button) => {
      const onStep = () => {
        showStory(activeStory + Number(button.dataset.storyStep));
        restartStoryTimer();
      };
      button.addEventListener("click", onStep);
      removeListeners.push(() => button.removeEventListener("click", onStep));
    });
    showStory(0);
    restartStoryTimer();

    const revealElements = document.querySelectorAll<HTMLElement>(".reveal");
    let revealObserver: IntersectionObserver | undefined;
    if ("IntersectionObserver" in window) {
      revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      }, { threshold: 0.1 });
      revealElements.forEach((element) => revealObserver?.observe(element));
    } else {
      revealElements.forEach((element) => element.classList.add("is-visible"));
    }

    return () => {
      removeListeners.forEach((remove) => remove());
      document.removeEventListener("click", onDocumentClick);
      window.clearInterval(storyTimer);
      revealObserver?.disconnect();
    };
  }, [setDialogKind]);
}

export function HomePage() {
  const [dialogKind, setDialogKind] = useState<InfoDialogKind | null>(null);
  useHomeInteractions(setDialogKind);

  return (
    <div>
      <HomeSections />
      <InfoDialog kind={dialogKind} onClose={() => setDialogKind(null)} />
    </div>
  );
}
