import Image from "next/image";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  BookOpenText,
  Boxes,
  ChartNoAxesCombined,
  Check,
  FileText,
  ReceiptText,
  Search,
  ShoppingBasket,
  Store,
  Truck,
} from "lucide-react";

function HeroBrandIdentity({
  className,
  appearance,
}: {
  className: string;
  appearance: "light" | "dark";
}) {
  return (
    <div className={`hero-brand-identity hero-brand-identity-${appearance} ${className}`}>
      <Image className="hero-brand-logo" src="/assets/images/boult-logo.jpeg" alt="BOULT logo" width={512} height={512} sizes="52px" />
      <span className="hero-brand-wordmark"><strong>BOULT</strong><small>BUSINESS SYSTEMS</small></span>
    </div>
  );
}

const businessTypes = [
  { title: "Retail", detail: "Everyday trade", icon: Store, style: "retail" },
  { title: "Grocery", detail: "Daily essentials", icon: ShoppingBasket, style: "grocery" },
  { title: "Wholesale", detail: "Bulk movement", icon: Boxes, style: "wholesale" },
  { title: "Distribution", detail: "Goods in motion", icon: Truck, style: "distribution" },
];

export function IndustriesHeroVisual() {
  return (
    <div className="industry-network-visual" role="img" aria-label="A central business platform connected to retail, grocery, wholesale, and distribution industries">
      <div className="industry-network-heading">
        <span>INDUSTRY NETWORK</span>
        <span>CONNECTED OVERVIEW</span>
      </div>
      <svg className="industry-network-links" viewBox="0 0 520 400" preserveAspectRatio="none" aria-hidden="true">
        <path d="M125 120 260 200M395 120 260 200M125 310 260 200M395 310 260 200" />
        <circle cx="125" cy="120" r="4" />
        <circle cx="395" cy="120" r="4" />
        <circle cx="125" cy="310" r="4" />
        <circle cx="395" cy="310" r="4" />
      </svg>
      <HeroBrandIdentity className="industry-network-hub" appearance="light" />
      {businessTypes.map(({ title, detail, icon: Icon, style }, index) => (
        <div className={`industry-network-node industry-network-node-${style}`} key={title} style={{ animationDelay: `${index * 0.18}s` }}>
          <span className="industry-network-node-icon"><Icon size={19} strokeWidth={1.7} aria-hidden="true" /></span>
          <span><strong>{title}</strong><small>{detail}</small></span>
        </div>
        ))}
    </div>
  );
}

const workflowStages = [
  { title: "Capture", detail: "Bring information in", icon: ReceiptText, status: "READY" },
  { title: "Organize", detail: "Keep work in order", icon: Boxes, status: "IN FLOW" },
  { title: "Review", detail: "Check the details", icon: Activity, status: "NEXT" },
  { title: "Complete", detail: "Move to the next task", icon: Check, status: "COMPLETE" },
];

export function SolutionsHeroVisual() {
  return (
    <div className="solutions-workflow-visual" role="img" aria-label="An illustrative workflow progressing through capture, organization, review, and completion">
      <div className="solutions-workflow-heading">
        <span><small>SMART WORKFLOW</small><strong>From task to done</strong></span>
        <span className="solutions-workflow-label">PROCESS</span>
      </div>
      <div className="solutions-workflow-layout">
        <div className="solutions-workflow-stages">
          <span className="solutions-workflow-rail" aria-hidden="true"><i /></span>
          {workflowStages.map(({ title, detail, icon: Icon, status }, index) => (
            <div className={`solutions-workflow-stage${index === workflowStages.length - 1 ? " is-complete" : ""}`} key={title} style={{ animationDelay: `${index * 0.16}s` }}>
              <span className="solutions-workflow-stage-icon"><Icon size={17} strokeWidth={1.8} aria-hidden="true" /></span>
              <span className="solutions-workflow-stage-copy"><strong>{title}</strong><small>{detail}</small></span>
              <span className="solutions-workflow-stage-status">{status}</span>
            </div>
          ))}
        </div>
        <span className="solutions-workflow-connector" aria-hidden="true"><i /></span>
        <HeroBrandIdentity className="solutions-workflow-brand" appearance="dark" />
      </div>
      <div className="solutions-workflow-footer"><span className="solutions-workflow-footer-dot" />A clear path through everyday work</div>
    </div>
  );
}

const comparisonStages = ["Input", "Organize", "Review", "Complete"];

export function CompareHeroVisual() {
  return (
    <div className="compare-workflow-visual" role="img" aria-label="An illustrative side-by-side comparison of two sample workflows with stage markers">
      <div className="compare-workflow-heading">
        <span>WORKFLOW COMPARISON</span>
        <span>ILLUSTRATIVE</span>
      </div>
      <HeroBrandIdentity className="compare-brand-core" appearance="dark" />
      <div className="compare-workflow-panels">
        {["Flow A", "Flow B"].map((title, flowIndex) => (
          <section className={`compare-workflow-panel compare-workflow-panel-${flowIndex === 0 ? "a" : "b"}`} key={title}>
            <div className="compare-workflow-panel-heading"><span>{flowIndex === 0 ? "01" : "02"}</span><strong>{title}</strong></div>
            <div className="compare-workflow-rows">
              {comparisonStages.map((stage, index) => (
                <div className="compare-workflow-row" key={stage} style={{ animationDelay: `${(flowIndex * 0.12) + (index * 0.14)}s` }}>
                  <span className="compare-workflow-check" style={{ animationDelay: `${(flowIndex * 0.12) + (index * 0.14)}s` }}><Check size={11} strokeWidth={2.2} aria-hidden="true" /></span>
                  <span>{stage}</span>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
      <div className="compare-workflow-foot"><span>Illustrative stages</span><ArrowRight size={15} aria-hidden="true" /><span>Side-by-side view</span></div>
    </div>
  );
}

export function FeaturesHeroVisual() {
  return (
    <div className="features-dashboard-visual" role="img" aria-label="Animated illustrative business dashboard with activity panels and a progress indicator, with no live or numerical business data">
      <div className="features-scene-topbar">
        <span className="features-scene-name">WORKSPACE OVERVIEW</span>
        <span className="features-scene-status">ILLUSTRATIVE</span>
      </div>
      <div className="features-scene-body">
        <div className="features-scene-intro">
          <span>Workspace at a glance</span>
          <strong>Everything in view</strong>
        </div>
        <HeroBrandIdentity className="features-scene-brand-core" appearance="light" />
        <div className="features-scene-summary-grid">
          {["Billing", "Inventory", "Activity"].map((label, index) => (
            <div className={`features-scene-summary features-scene-summary-${index + 1}`} key={label}>
              <small>{label}</small>
              <span className="features-scene-summary-lines"><i /><i /></span>
              <span className="features-scene-summary-tag">Overview</span>
            </div>
          ))}
        </div>
        <div className="features-scene-lower">
          <section className="features-scene-panel features-scene-chart">
            <div className="features-scene-panel-heading">
              <span><small>ILLUSTRATIVE VIEW</small><strong>Activity flow</strong></span>
              <ChartNoAxesCombined size={17} aria-hidden="true" />
            </div>
            <div className="features-scene-bars" aria-hidden="true">
              {Array.from({ length: 7 }, (_, index) => <span key={index} />)}
            </div>
            <div className="features-scene-chart-labels"><span>INPUT</span><span>PROCESS</span><span>REVIEW</span><span>DONE</span></div>
          </section>
          <section className="features-scene-panel features-scene-progress">
            <div className="features-scene-panel-heading">
              <span><small>WORKFLOW STATUS</small><strong>Progress view</strong></span>
              <Activity size={17} aria-hidden="true" />
            </div>
            <div className="features-scene-progress-content">
              <svg className="features-scene-progress-ring" viewBox="0 0 96 96" aria-hidden="true">
                <circle className="features-scene-progress-track" cx="48" cy="48" r="40" />
                <circle className="features-scene-progress-fill" cx="48" cy="48" r="40" />
              </svg>
              <span><strong>In motion</strong><small>Illustrative status</small></span>
            </div>
            <span className="features-scene-progress-line"><i /></span>
          </section>
        </div>
        <section className="features-scene-feed">
          <div className="features-scene-feed-heading"><strong>Workspace panels</strong><span>PREVIEW</span></div>
          <div className="features-scene-row">
            <span className="features-scene-row-icon"><ReceiptText size={13} aria-hidden="true" /></span>
            <span><strong>Billing activity</strong><small>Example panel</small></span>
            <span className="features-scene-row-state">OPEN</span>
          </div>
          <div className="features-scene-row">
            <span className="features-scene-row-icon"><Boxes size={13} aria-hidden="true" /></span>
            <span><strong>Inventory activity</strong><small>Example panel</small></span>
            <span className="features-scene-row-state">OPEN</span>
          </div>
        </section>
        <span className="features-scene-disclaimer">Illustrative interface · No live data</span>
      </div>
    </div>
  );
}

type FeatureCardPreviewProps = {
  label: string;
  kind: "billing" | "inventory" | "transactions" | "records" | "expenses" | "reports" | "performance";
};

export function FeatureCardPreview({ label, kind }: FeatureCardPreviewProps) {
  return (
    <div className={`feature-card-preview feature-card-preview-${kind}`} aria-hidden="true">
      <div className="feature-card-preview-top">
        <span className="feature-card-preview-mark">B.</span>
        <strong>{label}</strong>
        <small>ILLUSTRATIVE</small>
      </div>
      <div className="feature-card-preview-body">
        {kind === "billing" && (
          <>
            <span className="feature-preview-pill">INVOICE · SAMPLE</span>
            <i className="feature-preview-line wide" /><i className="feature-preview-line" /><i className="feature-preview-line short" />
            <strong className="feature-preview-total">₹ 1,750</strong>
          </>
        )}
        {kind === "inventory" && (
          <>
            <div className="feature-preview-stock"><i /><span>Everyday item</span><b>24</b></div>
            <div className="feature-preview-stock"><i /><span>Popular item</span><b>12</b></div>
            <div className="feature-preview-stock"><i /><span>New arrival</span><b>08</b></div>
          </>
        )}
        {kind === "transactions" && (
          <>
            <div className="feature-preview-metric"><small>SALES</small><strong>₹ 48,260</strong><i /></div>
            <div className="feature-preview-bars"><i /><i /><i /><i /><i /><i /></div>
          </>
        )}
        {kind === "records" && (
          <>
            <div className="feature-preview-person"><i /><span><b>Customer record</b><small>Contact details · Sample</small></span></div>
            <div className="feature-preview-person"><i /><span><b>Supplier record</b><small>Purchase details · Sample</small></span></div>
          </>
        )}
        {kind === "expenses" && (
          <>
            <div className="feature-preview-metric"><small>EXPENSES · SAMPLE</small><strong>₹ 8,420</strong></div>
            <div className="feature-preview-line wide" /><div className="feature-preview-line short" />
          </>
        )}
        {kind === "reports" && (
          <>
            <div className="feature-preview-chart"><i /><i /><i /><i /><i /><i /><i /></div>
            <div className="feature-preview-chart-labels"><span>WEEKLY SUMMARY</span><span>SAMPLE</span></div>
          </>
        )}
        {kind === "performance" && (
          <>
            <div className="feature-preview-performance"><span>Business activity</span><b>In view</b></div>
            <div className="feature-preview-progress"><i /></div>
            <div className="feature-preview-line wide" />
          </>
        )}
      </div>
    </div>
  );
}

const resourceCards = [
  { title: "Billing basics", category: "PRACTICAL GUIDE", icon: ReceiptText, style: "billing" },
  { title: "Inventory insights", category: "ARTICLE", icon: Boxes, style: "inventory" },
  { title: "Business reports", category: "WALKTHROUGH", icon: ChartNoAxesCombined, style: "reports" },
  { title: "Customer records", category: "REFERENCE", icon: FileText, style: "customers" },
];

export function ResourcesHeroVisual() {
  return (
    <div className="resources-library-visual" role="img" aria-label="An illustrative business resource library with a search field and organized guide, article, and walkthrough cards">
      <div className="resources-library-heading">
        <span className="resources-library-brand"><BookOpenText size={18} aria-hidden="true" /></span>
        <span><small>KNOWLEDGE HUB</small><strong>Ideas for everyday work</strong></span>
      </div>
      <div className="resources-library-search">
        <Search size={15} strokeWidth={1.8} aria-hidden="true" />
        <span>Find a guide or topic</span>
        <i className="resources-library-caret" aria-hidden="true" />
        <span className="resources-library-search-key">↵</span>
      </div>
      <div className="resources-library-grid">
        {resourceCards.map(({ title, category, icon: Icon, style }, index) => (
          <article className={`resources-library-card resources-library-card-${style}`} key={title} style={{ animationDelay: `${index * 0.16}s` }}>
            <div className="resources-library-card-top">
              <span className="resources-library-card-icon"><Icon size={17} strokeWidth={1.7} aria-hidden="true" /></span>
              <span>{category}</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </div>
            <strong>{title}</strong>
            <span className="resources-library-lines"><i /><i /><i /></span>
            <span className="resources-library-card-foot"><FileText size={12} aria-hidden="true" /> Read and explore</span>
          </article>
        ))}
        <HeroBrandIdentity className="resources-library-brand-core" appearance="light" />
      </div>
      <div className="resources-library-footer"><span className="resources-library-footer-dot" />Guides, articles and useful insights</div>
    </div>
  );
}
