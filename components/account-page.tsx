"use client";

import { useRef, useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { BusinessPhoto } from "@/components/business-photo";

export type AccountView = "demo" | "trial" | "login";

const routeContent: Record<AccountView, {
  eyebrow: string;
  title: string;
  description: string;
  button: string;
  notice: string;
}> = {
  demo: {
    eyebrow: "LET'S TALK THROUGH YOUR WORKFLOW",
    title: "Book a BOULT demo",
    description: "Share a little context about your business and our team will follow up about your enquiry.",
    button: "Preview Demo Request",
    notice: "We received your enquiry and the confirmation email was accepted for delivery.",
  },
  trial: {
    eyebrow: "EXPLORE AT YOUR OWN PACE",
    title: "Start with a clearer view.",
    description: "Create a registration preview for a BOULT workspace. This concept has no account service, so no account will be created.",
    button: "Continue to registration preview",
    notice: "No registration was created. This frontend preview has no account backend.",
  },
  login: {
    eyebrow: "YOUR WORKSPACE",
    title: "Log in to BOULT",
    description: "This concept site does not include accounts or authentication. The form below is a visual frontend preview only.",
    button: "Preview log in",
    notice: "No login was attempted. This preview has no authentication service.",
  },
};

function BusinessFields({ view }: { view: AccountView }) {
  const businesses = view === "demo"
    ? ["Retail", "Wholesale or Distribution", "Food and Dining", "Services", "Other"]
    : ["Retail", "Wholesale or distribution", "Food and dining", "Services", "Other"];

  return (
    <>
      <label>
        {view === "demo" ? "Your Name" : "Your name"}
        <input name="name" autoComplete="name" required />
      </label>
      <label>
        {view === "demo" ? "Work Email" : "Work email"}
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label>
        {view === "demo" ? "Business Type" : "Business type"}
        <select name="business" required defaultValue="">
          <option value="">Choose one</option>
          {businesses.map((business) => <option key={business}>{business}</option>)}
        </select>
      </label>
    </>
  );
}

function FormFields({ view }: { view: AccountView }) {
  if (view === "login") {
    return (
      <>
        <label>
          Email address
          <input name="email" type="email" autoComplete="email" required />
        </label>
        <label>
          Password
          <input name="password" type="password" autoComplete="current-password" required />
        </label>
      </>
    );
  }

  return (
    <>
      <BusinessFields view={view} />
      {view === "demo" && (
        <label>
          What would you like to explore?
          <textarea name="message" rows={3} />
        </label>
      )}
    </>
  );
}

export function AccountPage({ view }: { view: AccountView }) {
  const content = routeContent[view];
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionMessage, setSubmissionMessage] = useState("");
  const [submissionError, setSubmissionError] = useState("");
  const submissionLock = useRef(false);
  const idempotencyKey = useRef<string | null>(null);

  function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null && !Array.isArray(value);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (view !== "demo") {
      setSubmitted(true);
      return;
    }

    if (submissionLock.current) return;
    submissionLock.current = true;
    setIsSubmitting(true);
    setSubmissionError("");

    const formData = new FormData(event.currentTarget);
    const requestId = idempotencyKey.current || crypto.randomUUID();
    idempotencyKey.current = requestId;

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Idempotency-Key": requestId,
        },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          business: formData.get("business"),
          message: formData.get("message"),
        }),
      });

      const result: unknown = await response.json().catch(() => null);
      if (!response.ok || !isRecord(result) || result.success !== true || typeof result.message !== "string") {
        const message = isRecord(result) && typeof result.message === "string"
          ? result.message
          : "We couldn't submit your enquiry. Please try again.";
        throw new Error(message);
      }

      idempotencyKey.current = null;
      setSubmissionMessage(result.message);
      setSubmitted(true);
    } catch (error) {
      setSubmissionError(error instanceof Error ? error.message : "We couldn't submit your enquiry. Please try again.");
    } finally {
      submissionLock.current = false;
      setIsSubmitting(false);
    }
  }

  return (
    <div className="account-page">
      <main className="account-layout page-width" id="main">
        <section className="account-aside">
          {view !== "demo" && (
            <BusinessPhoto
              className="account-aside-photo"
              src="/assets/images/contact-support.webp"
              alt="Customer-support professional working at a computer"
            />
          )}
          {view === "demo" ? (
            <>
              <p className="eyebrow eyebrow-light"><span className="eyebrow-line" /> CONTACT BOULT</p>
              <h1>LET'S TALK BUSINESS</h1>
              <h2 className="account-aside-subheading">We're here to help you grow smarter.</h2>
              <p>
                Have questions about BOULT Business Systems? Looking for a smarter way to manage billing, inventory, sales, and everyday operations? We'd love to hear from you.
                <br /><br />
                Let's connect and find the right solution for your business.
              </p>
            </>
          ) : (
            <>
              <p className="eyebrow eyebrow-light"><span className="eyebrow-line" /> BUSINESS, IN MOTION</p>
              <h1>Keep the<br />whole picture<br /><em>in view.</em></h1>
              <p>Billing, stock and business activity—brought together in one considered workspace.</p>
            </>
          )}
          <div className="account-aside-mark" aria-hidden="true"><span>SELL</span><i /><span>TRACK</span><i /><span>GROW</span></div>
        </section>
        <section className="account-panel" aria-live="polite">
          <div className="account-panel-inner">
            <p className="eyebrow"><span className="eyebrow-line" /> {content.eyebrow}</p>
            <h2 id="account-title">{content.title}</h2>
            <p className="account-description">{content.description}</p>
            <form
              className="account-form"
              onSubmit={handleSubmit}
              onChange={view === "demo" ? () => {
                if (!submissionLock.current) {
                  idempotencyKey.current = null;
                  setSubmissionError("");
                  setSubmissionMessage("");
                  setSubmitted(false);
                }
              } : undefined}
            >
              <div className="account-fields"><FormFields view={view} /></div>
              <button className="button button-dark" type="submit" disabled={view === "demo" && isSubmitting}>
                {isSubmitting && view === "demo" ? "Sending..." : content.button}<ArrowUpRight size={15} aria-hidden="true" />
              </button>
              {submitted && <p className="account-notice" role="status">{view === "demo" ? submissionMessage : content.notice}</p>}
              {submissionError && <p className="account-notice account-notice-error" role="alert">{submissionError}</p>}
            </form>
            <p className="account-disclaimer">
              {view === "demo" ? "Your details will be used to respond to your enquiry." : "Frontend preview only · No information is transmitted or stored"}
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
