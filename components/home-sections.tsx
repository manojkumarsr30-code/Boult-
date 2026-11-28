import Link from "next/link";
import Image from "next/image";
import { useRef, useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import { Activity, Boxes, ChartNoAxesCombined, Check, ReceiptText, ShoppingBasket, Users } from "lucide-react";
import { BusinessPhoto } from "@/components/business-photo";

function HomeVisualBrand({ compact = false }: { compact?: boolean }) {
  return (
    <span className={`home-visual-brand${compact ? " home-visual-brand-compact" : ""}`}>
      <Image className="home-visual-brand-logo" src="/assets/images/boult-logo.jpeg" alt="BOULT logo" width={512} height={512} />
      <span className="home-visual-brand-copy">
        <strong>BOULT</strong>
        <small>BUSINESS SYSTEMS</small>
      </span>
    </span>
  );
}

function HomeSection01() {
  return (
    <motion.section className={"hero section-dark"} id={"home"} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.03 }} transition={{ duration: 0.55, ease: "easeOut" }}>
      {"\n        "}
      <div className={"hero-orbit orbit-one"} aria-hidden={"true"} />
      {"\n        "}
      <div className={"hero-orbit orbit-two"} aria-hidden={"true"} />
      {"\n        "}
      <div className={"hero-inner page-width"}>
        {"\n          "}
        <div className={"hero-copy reveal"}>
          {"\n            "}
          <p className={"eyebrow eyebrow-light"}>
            <span className={"eyebrow-line"} />
            {" ALL-IN-ONE BUSINESS MANAGEMENT SOFTWARE"}
          </p>
          {"\n            "}
          <h1>
            {"Run Your Business Smarter. Manage Everything in One Place."}
          </h1>
          {"\n            "}
          <p className={"hero-description"}>
            {"BOULT Business Systems helps businesses simplify billing, manage inventory, track sales, handle purchases, and monitor business performance through one powerful platform. Spend less time on manual work and more time growing your business."}
          </p>
          {"\n            "}
          <div className={"hero-actions"}>
            {"\n              "}
            <Link className={"button button-primary"} href={"/book-demo"}>
              {"Book a Free Demo "}
              <span aria-hidden={"true"}>
                {"↗"}
              </span>
            </Link>
            {"\n              "}
            <Link className={"button button-ghost"} href={"/features"}>
              {"Explore Features "}
              <span aria-hidden={"true"}>
                {"↗"}
              </span>
            </Link>
            {"\n            "}
          </div>
          {"\n            "}
          <ul className={"hero-benefits"} aria-label={"BOULT business management benefits"}>
            <li><Check size={14} aria-hidden={"true"} />Fast &amp; Easy Billing</li>
            <li><Check size={14} aria-hidden={"true"} />Smart Inventory Management</li>
            <li><Check size={14} aria-hidden={"true"} />Complete Sales &amp; Purchase Tracking</li>
            <li><Check size={14} aria-hidden={"true"} />Business Reports &amp; Insights</li>
          </ul>
          {"\n          "}
        </div>
        {"\n          "}
        <div
          className={"hero-art reveal"}
          role={"img"}
          aria-label={"Illustrative BOULT workspace preview showing billing, GST, inventory, sales, purchases, customers, payments, expenses and reports"}
        >
          <div className={"hero-ecosystem"}>
            <div className={"hero-ecosystem-glow"} aria-hidden={"true"} />
            <div className={"hero-ecosystem-orbit hero-ecosystem-orbit-outer"} aria-hidden={"true"} />
            <div className={"hero-ecosystem-orbit hero-ecosystem-orbit-inner"} aria-hidden={"true"} />
            <i className={"hero-ecosystem-particle hero-ecosystem-particle-one"} aria-hidden={"true"} />
            <i className={"hero-ecosystem-particle hero-ecosystem-particle-two"} aria-hidden={"true"} />
            <i className={"hero-ecosystem-particle hero-ecosystem-particle-three"} aria-hidden={"true"} />
            <svg className={"hero-ecosystem-wires"} viewBox={"0 0 620 500"} preserveAspectRatio={"none"} aria-hidden={"true"}>
              <path className={"hero-ecosystem-wire"} d={"M310 250 C235 180 165 105 85 60"} />
              <path className={"hero-ecosystem-wire hero-ecosystem-wire-pulse"} d={"M310 250 C235 180 165 105 85 60"} />
              <path className={"hero-ecosystem-wire"} d={"M310 250 C385 180 455 105 535 60"} />
              <path className={"hero-ecosystem-wire hero-ecosystem-wire-pulse"} d={"M310 250 C385 180 455 105 535 60"} />
              <path className={"hero-ecosystem-wire"} d={"M310 250 C225 240 155 230 85 230"} />
              <path className={"hero-ecosystem-wire hero-ecosystem-wire-pulse"} d={"M310 250 C225 240 155 230 85 230"} />
              <path className={"hero-ecosystem-wire"} d={"M310 250 C395 240 465 230 535 230"} />
              <path className={"hero-ecosystem-wire hero-ecosystem-wire-pulse"} d={"M310 250 C395 240 465 230 535 230"} />
              <path className={"hero-ecosystem-wire"} d={"M310 250 C235 320 165 395 85 440"} />
              <path className={"hero-ecosystem-wire hero-ecosystem-wire-pulse"} d={"M310 250 C235 320 165 395 85 440"} />
              <path className={"hero-ecosystem-wire"} d={"M310 250 C385 320 455 395 535 440"} />
              <path className={"hero-ecosystem-wire hero-ecosystem-wire-pulse"} d={"M310 250 C385 320 455 395 535 440"} />
            </svg>
            <div className={"hero-ecosystem-core"}>
              <span className={"hero-ecosystem-core-orbit"} aria-hidden={"true"} />
              <Image className={"hero-ecosystem-logo"} src={"/assets/images/boult-logo.jpeg"} alt={""} width={512} height={512} />
              <strong>BOULT</strong>
              <span className={"hero-ecosystem-wordmark"}>BUSINESS SYSTEMS</span>
              <div className={"hero-ecosystem-message"} aria-hidden={"true"}>
                <span>Everything connected in one platform</span>
                <span>Stay close to stock and payments</span>
                <span>See the shape of your business day</span>
                <span>Clearer decisions, less manual work</span>
              </div>
              <span className={"hero-ecosystem-static-message"}>Illustrative product preview</span>
            </div>
            <div className={"hero-ecosystem-feature-grid"}>
              <article className={"hero-ecosystem-card hero-ecosystem-card-billing"}>
                <div className={"hero-ecosystem-card-heading"}>
                  <span className={"hero-ecosystem-card-icon"}><ReceiptText size={15} aria-hidden={"true"} /></span>
                  <span><strong>Billing &amp; GST</strong><small>Invoice details · tax summaries</small></span>
                </div>
                <div className={"hero-ecosystem-card-preview"}>
                  <span>INVOICE WORKFLOW</span><i /><i /><i />
                </div>
              </article>
              <article className={"hero-ecosystem-card hero-ecosystem-card-inventory"}>
                <div className={"hero-ecosystem-card-heading"}>
                  <span className={"hero-ecosystem-card-icon"}><Boxes size={15} aria-hidden={"true"} /></span>
                  <span><strong>Inventory &amp; Stock</strong><small>Items · purchases · suppliers</small></span>
                </div>
                <div className={"hero-ecosystem-card-preview"}>
                  <span>ITEM RECORDS</span><i /><i /><i />
                </div>
              </article>
              <article className={"hero-ecosystem-card hero-ecosystem-card-sales"}>
                <div className={"hero-ecosystem-card-heading"}>
                  <span className={"hero-ecosystem-card-icon"}><Activity size={15} aria-hidden={"true"} /></span>
                  <span><strong>Sales &amp; Payments</strong><small>Transactions · payment status</small></span>
                </div>
                <div className={"hero-ecosystem-card-preview"}>
                  <span>ACTIVITY VIEW</span><i /><i /><i />
                </div>
              </article>
              <article className={"hero-ecosystem-card hero-ecosystem-card-purchases"}>
                <div className={"hero-ecosystem-card-heading"}>
                  <span className={"hero-ecosystem-card-icon"}><ShoppingBasket size={15} aria-hidden={"true"} /></span>
                  <span><strong>Purchases &amp; Suppliers</strong><small>Purchase entries · supplier records</small></span>
                </div>
                <div className={"hero-ecosystem-card-preview"}>
                  <span>PURCHASE WORKFLOW</span><i /><i /><i />
                </div>
              </article>
              <article className={"hero-ecosystem-card hero-ecosystem-card-customers"}>
                <div className={"hero-ecosystem-card-heading"}>
                  <span className={"hero-ecosystem-card-icon"}><Users size={15} aria-hidden={"true"} /></span>
                  <span><strong>Customer Records</strong><small>Customer accounts · billing details</small></span>
                </div>
                <div className={"hero-ecosystem-card-preview"}>
                  <span>ACCOUNT DETAILS</span><i /><i /><i />
                </div>
              </article>
              <article className={"hero-ecosystem-card hero-ecosystem-card-reports"}>
                <div className={"hero-ecosystem-card-heading"}>
                  <span className={"hero-ecosystem-card-icon"}><ChartNoAxesCombined size={15} aria-hidden={"true"} /></span>
                  <span><strong>Expenses &amp; Reports</strong><small>Customers · expenses · analytics</small></span>
                </div>
                <div className={"hero-ecosystem-card-preview"}>
                  <span>PERFORMANCE VIEW</span><i /><i /><i />
                </div>
              </article>
            </div>
            <span className={"hero-ecosystem-note"}>Illustrative workflows · No live business data</span>
          </div>
        </div>
        {"\n        "}
      </div>
      {"\n        "}
    </motion.section>
  );
}

function HomeSection03() {
  return (
    <motion.section className={"section ecosystem-section page-width"} id={"features"} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.03 }} transition={{ duration: 0.55, ease: "easeOut" }}>
      {"\n        "}
      <div className={"section-heading centered reveal"}>
        {"\n          "}
        <p className={"eyebrow"}>
          <span className={"eyebrow-line"} />
          {" ONE CONNECTED WORKSPACE"}
        </p>
        {"\n          "}
        <h2>
          {"From the counter"}
          <br />
          {"to the bigger picture."}
        </h2>
        {"\n          "}
        <p>
          {"Bring everyday tasks into a rhythm your whole team can follow."}
        </p>
        {"\n        "}
      </div>
      {"\n        "}
      <div className={"ecosystem-layout reveal"}>
        {"\n          "}
        <div className={"feature-tabs"} role={"tablist"} aria-label={"BOULT workspace areas"}>
          {"\n            "}
          <button className={"feature-tab is-active"} id={"tab-billing"} type={"button"} role={"tab"} aria-selected={"true"} aria-controls={"panel-billing"} data-tab={"billing"}>
            <span className={"tab-number"}>
              {"01"}
            </span>
            <span>
              <b>
                {"Billing & invoices"}
              </b>
              <small>
                {"Create, share and follow up"}
              </small>
            </span>
            <span className={"tab-arrow"} aria-hidden={"true"}>
              {"↗"}
            </span>
          </button>
          {"\n            "}
          <button className={"feature-tab"} id={"tab-accounting"} type={"button"} role={"tab"} aria-selected={"false"} aria-controls={"panel-accounting"} data-tab={"accounting"}>
            <span className={"tab-number"}>
              {"02"}
            </span>
            <span>
              <b>
                {"Accounts & expenses"}
              </b>
              <small>
                {"Keep money movements visible"}
              </small>
            </span>
            <span className={"tab-arrow"} aria-hidden={"true"}>
              {"↗"}
            </span>
          </button>
          {"\n            "}
          <button className={"feature-tab"} id={"tab-inventory"} type={"button"} role={"tab"} aria-selected={"false"} aria-controls={"panel-inventory"} data-tab={"inventory"}>
            <span className={"tab-number"}>
              {"03"}
            </span>
            <span>
              <b>
                {"Inventory & purchases"}
              </b>
              <small>
                {"Know what is moving"}
              </small>
            </span>
            <span className={"tab-arrow"} aria-hidden={"true"}>
              {"↗"}
            </span>
          </button>
          {"\n            "}
          <button className={"feature-tab"} id={"tab-pos"} type={"button"} role={"tab"} aria-selected={"false"} aria-controls={"panel-pos"} data-tab={"pos"}>
            <span className={"tab-number"}>
              {"04"}
            </span>
            <span>
              <b>
                {"Point of sale"}
              </b>
              <small>
                {"Keep the counter flowing"}
              </small>
            </span>
            <span className={"tab-arrow"} aria-hidden={"true"}>
              {"↗"}
            </span>
          </button>
          {"\n            "}
          <button className={"feature-tab"} id={"tab-tax"} type={"button"} role={"tab"} aria-selected={"false"} aria-controls={"panel-tax"} data-tab={"tax"}>
            <span className={"tab-number"}>
              {"05"}
            </span>
            <span>
              <b>
                {"GST & reports"}
              </b>
              <small>
                {"Bring details together"}
              </small>
            </span>
            <span className={"tab-arrow"} aria-hidden={"true"}>
              {"↗"}
            </span>
          </button>
          {"\n          "}
        </div>
        {"\n          "}
        <div className={"feature-panels"}>
          {"\n            "}
          <article className={"feature-panel is-active"} id={"panel-billing"} role={"tabpanel"} aria-labelledby={"tab-billing"} data-panel={"billing"}>
            {"\n              "}
            <div className={"panel-copy"}>
              <span className={"panel-kicker"}>
                {"01 / SELL WITH CLARITY"}
              </span>
              <h3>
                {"Good business"}
                <br />
                {"starts with a clear bill."}
              </h3>
              <p>
                {"Build itemised invoices, keep customer details close and see what still needs a follow-up—all without losing the flow of a busy day."}
              </p>
              <Link className={"text-link"} href={"/solutions/sell-bill"}>
                {"Explore billing "}
                <span>
                  {"→"}
                </span>
              </Link>
            </div>
            {"\n              "}
            <div className={"mini-app invoice-app"} aria-label={"Sample invoice interface"}>
              <div className={"mini-top"}>
                <HomeVisualBrand compact />
                <span>
                  {"New invoice "}
                  <b>
                    {"⌄"}
                  </b>
                </span>
                <span className={"mini-state"}>
                  {"DRAFT"}
                </span>
              </div>
              <div className={"invoice-title"}>
                <div>
                  <small>
                    {"INVOICE TO"}
                  </small>
                  <b>
                    {"Aria Living"}
                  </b>
                  <span>
                    {"Customer account"}
                  </span>
                </div>
                <div>
                  <small>
                    {"INVOICE NO."}
                  </small>
                  <b>
                    {"BL-2026-048"}
                  </b>
                  <span>
                    {"24 Nov 2026"}
                  </span>
                </div>
              </div>
              <div className={"invoice-table"}>
                <div className={"invoice-row invoice-head"}>
                  <span>
                    {"ITEM"}
                  </span>
                  <span>
                    {"QTY"}
                  </span>
                  <span>
                    {"AMOUNT"}
                  </span>
                </div>
                <div className={"invoice-row"}>
                  <span>
                    <b>
                      {"Everyday tote"}
                    </b>
                    <small>
                      {"SKU · BAG-024"}
                    </small>
                  </span>
                  <span>
                    {"2"}
                  </span>
                  <span>
                    {"₹ 1,180"}
                  </span>
                </div>
                <div className={"invoice-row"}>
                  <span>
                    <b>
                      {"Desk organiser"}
                    </b>
                    <small>
                      {"SKU · ORG-105"}
                    </small>
                  </span>
                  <span>
                    {"1"}
                  </span>
                  <span>
                    {"₹ 840"}
                  </span>
                </div>
              </div>
              <div className={"invoice-total"}>
                <span>
                  {"Invoice total"}
                </span>
                <b>
                  {"₹ 2,020"}
                </b>
              </div>
              <div className={"invoice-button"}>
                {"Save invoice "}
                <span>
                  {"↗"}
                </span>
              </div>
            </div>
            {"\n            "}
          </article>
          {"\n            "}
          <article className={"feature-panel"} id={"panel-accounting"} role={"tabpanel"} aria-labelledby={"tab-accounting"} data-panel={"accounting"} hidden={true}>
            {"\n              "}
            <div className={"panel-copy"}>
              <span className={"panel-kicker"}>
                {"02 / SEE THE FLOW"}
              </span>
              <h3>
                {"Make the numbers"}
                <br />
                {"easier to follow."}
              </h3>
              <p>
                {"Keep income, expenses and payments in one view, so routine checks feel less like a hunt across notebooks and spreadsheets."}
              </p>
              <Link className={"text-link"} href={"/solutions/accounts"}>
                {"Explore accounts "}
                <span>
                  {"→"}
                </span>
              </Link>
            </div>
            {"\n              "}
            <div className={"mini-app account-app"} aria-label={"Sample accounts interface"}>
              <div className={"mini-top"}>
                <HomeVisualBrand compact />
                <span>
                  {"Cash flow "}
                  <b>
                    {"⌄"}
                  </b>
                </span>
                <span className={"mini-period"}>
                  {"This month"}
                </span>
              </div>
              <div className={"account-balance"}>
                <small>
                  {"NET MOVEMENT"}
                </small>
                <b>
                  {"₹ 1,26,480"}
                </b>
                <span>
                  {"Based on recorded entries"}
                </span>
              </div>
              <div className={"account-line"}>
                <span className={"account-icon"}>
                  {"↙"}
                </span>
                <span>
                  <b>
                    {"Customer payment"}
                  </b>
                  <small>
                    {"Today · Aria Living"}
                  </small>
                </span>
                <strong>
                  {"+ ₹ 8,200"}
                </strong>
              </div>
              <div className={"account-line"}>
                <span className={"account-icon account-expense"}>
                  {"↗"}
                </span>
                <span>
                  <b>
                    {"Store supplies"}
                  </b>
                  <small>
                    {"Yesterday · Office & more"}
                  </small>
                </span>
                <strong className={"expense-amount"}>
                  {"− ₹ 2,450"}
                </strong>
              </div>
              <div className={"account-progress"}>
                <span>
                  {"Monthly overview"}
                </span>
                <div>
                  <i />
                </div>
                <small>
                  {"Income & expense entries"}
                </small>
              </div>
            </div>
            {"\n            "}
          </article>
          {"\n            "}
          <article className={"feature-panel"} id={"panel-inventory"} role={"tabpanel"} aria-labelledby={"tab-inventory"} data-panel={"inventory"} hidden={true}>
            {"\n              "}
            <div className={"panel-copy"}>
              <span className={"panel-kicker"}>
                {"03 / KEEP STOCK IN SIGHT"}
              </span>
              <h3>
                {"Know what is here."}
                <br />
                {"Know what is next."}
              </h3>
              <p>
                {"Organise items, record purchases and keep useful stock context nearby—so decisions are made with a fuller picture."}
              </p>
              <Link className={"text-link"} href={"#inventory"}>
                {"Explore inventory "}
                <span>
                  {"→"}
                </span>
              </Link>
            </div>
            {"\n              "}
            <div className={"mini-app stock-app"} aria-label={"Sample stock interface"}>
              <div className={"mini-top"}>
                <HomeVisualBrand compact />
                <span>
                  {"Items overview "}
                  <b>
                    {"⌄"}
                  </b>
                </span>
                <span className={"mini-add"}>
                  {"＋ Add item"}
                </span>
              </div>
              <div className={"stock-summary"}>
                <div>
                  <small>
                    {"ITEMS IN VIEW"}
                  </small>
                  <b>
                    {"248"}
                  </b>
                </div>
                <div>
                  <small>
                    {"LOW STOCK CHECK"}
                  </small>
                  <b>
                    {"Review "}
                    <i>
                      {"06"}
                    </i>
                  </b>
                </div>
              </div>
              <div className={"stock-item"}>
                <span className={"item-thumb thumb-a"}>
                  {"01"}
                </span>
                <span>
                  <b>
                    {"Canvas tote · Natural"}
                  </b>
                  <small>
                    {"SKU BAG-024"}
                  </small>
                </span>
                <span className={"stock-level"}>
                  <b>
                    {"18"}
                  </b>
                  <small>
                    {"In stock"}
                  </small>
                </span>
              </div>
              <div className={"stock-item"}>
                <span className={"item-thumb thumb-b"}>
                  {"02"}
                </span>
                <span>
                  <b>
                    {"Desk organiser · Oak"}
                  </b>
                  <small>
                    {"SKU ORG-105"}
                  </small>
                </span>
                <span className={"stock-level"}>
                  <b>
                    {"7"}
                  </b>
                  <small className={"stock-low"}>
                    {"Review stock"}
                  </small>
                </span>
              </div>
              <div className={"stock-item"}>
                <span className={"item-thumb thumb-c"}>
                  {"03"}
                </span>
                <span>
                  <b>
                    {"Daily journal · Sand"}
                  </b>
                  <small>
                    {"SKU STA-008"}
                  </small>
                </span>
                <span className={"stock-level"}>
                  <b>
                    {"42"}
                  </b>
                  <small>
                    {"In stock"}
                  </small>
                </span>
              </div>
            </div>
            {"\n            "}
          </article>
          {"\n            "}
          <article className={"feature-panel"} id={"panel-pos"} role={"tabpanel"} aria-labelledby={"tab-pos"} data-panel={"pos"} hidden={true}>
            {"\n              "}
            <div className={"panel-copy"}>
              <span className={"panel-kicker"}>
                {"04 / KEEP THE COUNTER MOVING"}
              </span>
              <h3>
                {"A smoother rhythm"}
                <br />
                {"at the point of sale."}
              </h3>
              <p>
                {"Bring item lookup, barcode workflows and payment tracking into a straightforward counter experience for your team."}
              </p>
              <Link className={"text-link"} href={"#pos"}>
                {"Explore point of sale "}
                <span>
                  {"→"}
                </span>
              </Link>
            </div>
            {"\n              "}
            <div className={"mini-app pos-app"} aria-label={"Sample point of sale interface"}>
              <div className={"mini-top"}>
                <HomeVisualBrand compact />
                <span>
                  {"Counter view "}
                  <b>
                    {"⌄"}
                  </b>
                </span>
                <span className={"pos-online"}>
                  <i />
                  {" Ready"}
                </span>
              </div>
              <div className={"pos-search"}>
                {"⌕   Find an item or scan barcode"}
              </div>
              <div className={"pos-items"}>
                <div className={"pos-product"}>
                  <span className={"product-shape shape-one"} />
                  <b>
                    {"Canvas tote"}
                  </b>
                  <small>
                    {"₹ 590"}
                  </small>
                </div>
                <div className={"pos-product"}>
                  <span className={"product-shape shape-two"} />
                  <b>
                    {"Desk organiser"}
                  </b>
                  <small>
                    {"₹ 840"}
                  </small>
                </div>
                <div className={"pos-product"}>
                  <span className={"product-shape shape-three"} />
                  <b>
                    {"Daily journal"}
                  </b>
                  <small>
                    {"₹ 320"}
                  </small>
                </div>
              </div>
              <div className={"pos-checkout"}>
                <span>
                  <small>
                    {"2 ITEMS"}
                  </small>
                  <b>
                    {"₹ 1,430"}
                  </b>
                </span>
                <span>
                  {"Continue "}
                  <b>
                    {"→"}
                  </b>
                </span>
              </div>
            </div>
            {"\n            "}
          </article>
          {"\n            "}
          <article className={"feature-panel"} id={"panel-tax"} role={"tabpanel"} aria-labelledby={"tab-tax"} data-panel={"tax"} hidden={true}>
            {"\n              "}
            <div className={"panel-copy"}>
              <span className={"panel-kicker"}>
                {"05 / GET THE DETAILS TOGETHER"}
              </span>
              <h3>
                {"Tax-ready records,"}
                <br />
                {"less last-minute searching."}
              </h3>
              <p>
                {"Keep invoice details and GST summaries organised, with useful views for reviewing your business activity."}
              </p>
              <Link className={"text-link"} href={"#tax"}>
                {"Explore GST & reports "}
                <span>
                  {"→"}
                </span>
              </Link>
            </div>
            {"\n              "}
            <div className={"mini-app report-app"} aria-label={"Sample tax report interface"}>
              <div className={"mini-top"}>
                <HomeVisualBrand compact />
                <span>
                  {"GST summary "}
                  <b>
                    {"⌄"}
                  </b>
                </span>
                <span className={"mini-period"}>
                  {"Oct–Nov"}
                </span>
              </div>
              <div className={"report-heading"}>
                <span>
                  {"REPORTING PERIOD"}
                </span>
                <b>
                  {"October – November 2026"}
                </b>
              </div>
              <div className={"report-metrics"}>
                <div>
                  <small>
                    {"SALES VALUE"}
                  </small>
                  <b>
                    {"₹ 3,42,800"}
                  </b>
                </div>
                <div>
                  <small>
                    {"TAX RECORDED"}
                  </small>
                  <b>
                    {"₹ 51,420"}
                  </b>
                </div>
              </div>
              <div className={"report-bars"}>
                <span style={{height:"32%"}} />
                <span style={{height:"48%"}} />
                <span style={{height:"38%"}} />
                <span style={{height:"68%"}} />
                <span style={{height:"56%"}} />
                <span style={{height:"82%"}} />
                <span style={{height:"62%"}} />
                <span style={{height:"94%"}} />
                <span style={{height:"73%"}} />
                <span style={{height:"100%"}} />
                <span style={{height:"82%"}} />
                <span style={{height:"90%"}} />
              </div>
              <div className={"report-legend"}>
                <span>
                  <i />
                  {"Taxable sales"}
                </span>
                <span>
                  {"Entries shown for illustration"}
                </span>
              </div>
            </div>
            {"\n            "}
          </article>
          {"\n          "}
        </div>
        {"\n        "}
      </div>
      {"\n      "}
    </motion.section>
  );
}

function HomeSection04() {
  return (
    <motion.section className={"section industries-section"} id={"industries"} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.03 }} transition={{ duration: 0.55, ease: "easeOut" }}>
      {"\n        "}
      <div className={"page-width"}>
        {"\n          "}
        <div className={"split-heading reveal"}>
          <div>
            <p className={"eyebrow"}>
              <span className={"eyebrow-line"} />
              {" MADE FOR YOUR KIND OF WORK"}
            </p>
            <h2>
              {"Different businesses."}
              <br />
              {"One clear rhythm."}
            </h2>
          </div>
          <p>
            {"BOULT brings practical tools together around the way your team sells, buys and keeps track."}
          </p>
        </div>
        {"\n          "}
        <div className={"industry-grid"}>
          {"\n            "}
          <Link className={"industry-card industry-large reveal"} href={"/industries/retail"}>
            <span className={"industry-index"}>
              {"01 / RETAIL"}
            </span>
            <BusinessPhoto className="industry-art" src="/assets/images/home-retail.webp" alt="Clothing and accessories displayed inside a retail shop" />
            <div>
              <h3>
                {"Retail & lifestyle"}
              </h3>
              <p>
                {"Keep everyday sales and item details close."}
              </p>
              <span className={"card-arrow"}>
                {"↗"}
              </span>
            </div>
          </Link>
          {"\n            "}
          <Link className={"industry-card reveal"} href={"#inventory"}>
            <span className={"industry-index"}>
              {"02 / DISTRIBUTION"}
            </span>
            <BusinessPhoto className="industry-art" src="/assets/images/home-wholesale.webp" alt="Stocked warehouse shelves ready for wholesale orders" />
            <div>
              <h3>
                {"Wholesale & trade"}
              </h3>
              <p>
                {"Follow stock, purchases and party accounts."}
              </p>
              <span className={"card-arrow"}>
                {"↗"}
              </span>
            </div>
          </Link>
          {"\n            "}
          <Link className={"industry-card reveal"} href={"#pos"}>
            <span className={"industry-index"}>
              {"03 / FOOD & DINING"}
            </span>
            <BusinessPhoto className="industry-art" src="/assets/images/home-food-dining.webp" alt="Restaurant dining area prepared for customers" />
            <div>
              <h3>
                {"Food & dining"}
              </h3>
              <p>
                {"Make counter billing part of a smoother day."}
              </p>
              <span className={"card-arrow"}>
                {"↗"}
              </span>
            </div>
          </Link>
          {"\n            "}
          <Link className={"industry-card reveal"} href={"/industries/services"}>
            <span className={"industry-index"}>
              {"04 / SERVICES"}
            </span>
            <BusinessPhoto className="industry-art" src="/assets/images/home-service-team.webp" alt="Small business team collaborating in a shared workspace" />
            <div>
              <h3>
                {"Service businesses"}
              </h3>
              <p>
                {"Bring invoices, costs and payments together."}
              </p>
              <span className={"card-arrow"}>
                {"↗"}
              </span>
            </div>
          </Link>
          {"\n          "}
        </div>
        {"\n        "}
      </div>
      {"\n      "}
    </motion.section>
  );
}

function HomeSection07() {
  return (
    <motion.section className={"stock-band"} id={"inventory"} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.03 }} transition={{ duration: 0.55, ease: "easeOut" }}>
      {"\n        "}
      <div className={"page-width stock-band-inner"}>
        {"\n          "}
        <div className={"detail-copy reveal"}>
          <p className={"eyebrow eyebrow-light"}>
            <span className={"eyebrow-line"} />
            {" INVENTORY WITHOUT THE GUESSWORK"}
          </p>
          <h2>
            {"See what is on hand."}
            <br />
            {"Stay ready for what is next."}
          </h2>
          <p>
            {"Follow items and purchases as they move through the business. Keep stock details accessible to the people who need them."}
          </p>
          <ul className={"check-list check-list-light"}>
            <li>
              {"Item catalogue and barcode support"}
            </li>
            <li>
              {"Stock movement and purchase records"}
            </li>
            <li>
              {"Low-stock review cues"}
            </li>
            <li>
              {"Supplier information alongside items"}
            </li>
          </ul>
          <Link className={"button button-primary"} href={"/book-demo"}>
            {"Explore inventory "}
            <span>
              {"↗"}
            </span>
          </Link>
        </div>
        {"\n          "}
        <div className={"inventory-overview reveal"} aria-label={"Illustrative inventory dashboard"}>
          <div className={"inventory-overview-head"}>
            <div className={"inventory-overview-brand"}>
              <Image src={"/assets/images/boult-logo.jpeg"} alt={""} width={512} height={512} />
              <span>
                <small>{"BOULT / INVENTORY"}</small>
                <b>{"Stock overview"}</b>
              </span>
            </div>
            <span className={"inventory-sample-tag"}>{"ILLUSTRATIVE DATA"}</span>
          </div>
          <div className={"inventory-metrics"}>
            <article className={"inventory-metric"}>
              <small>{"TOTAL ITEMS"}</small>
              <b>{"128"}</b>
              <span>{"Catalogue"}</span>
            </article>
            <article className={"inventory-metric"}>
              <small>{"AVAILABLE"}</small>
              <b>{"114"}</b>
              <span>{"Ready to sell"}</span>
            </article>
            <article className={"inventory-metric inventory-metric-warning"}>
              <small>{"LOW STOCK"}</small>
              <b>{"8"}</b>
              <span>{"Review items"}</span>
            </article>
            <article className={"inventory-metric inventory-metric-empty"}>
              <small>{"OUT OF STOCK"}</small>
              <b>{"6"}</b>
              <span>{"Needs restock"}</span>
            </article>
          </div>
          <div className={"inventory-insights"}>
            <div className={"inventory-health"}>
              <div className={"inventory-panel-heading"}>
                <span>
                  <small>{"STOCK HEALTH"}</small>
                  <b>{"Availability mix"}</b>
                </span>
                <span className={"inventory-period"}>{"Sample"}</span>
              </div>
              <div className={"inventory-health-bar"} aria-hidden={true}>
                <i />
                <i />
                <i />
              </div>
              <div className={"inventory-legend"}>
                <span><i className={"legend-available"} />{"Available"}<b>{"114"}</b></span>
                <span><i className={"legend-low"} />{"Low stock"}<b>{"8"}</b></span>
                <span><i className={"legend-empty"} />{"Out of stock"}<b>{"6"}</b></span>
              </div>
            </div>
            <div className={"inventory-review"}>
              <div className={"inventory-panel-heading"}>
                <span>
                  <small>{"REORDER REVIEW"}</small>
                  <b>{"Needs attention"}</b>
                </span>
                <span className={"inventory-alert-dot"} aria-hidden={true} />
              </div>
              <div className={"inventory-review-row"}>
                <span className={"inventory-product-icon product-icon-sand"} />
                <span><b>{"Desk organiser"}</b><small>{"7 units remaining"}</small></span>
                <i className={"inventory-review-meter"} />
              </div>
              <div className={"inventory-review-row"}>
                <span className={"inventory-product-icon product-icon-sage"} />
                <span><b>{"Travel pouch"}</b><small>{"4 units remaining"}</small></span>
                <i className={"inventory-review-meter inventory-review-meter-short"} />
              </div>
            </div>
          </div>
          <div className={"inventory-overview-foot"}>
            <span>{"Sample workspace · illustrative figures"}</span>
            <span><i />{" Stock records at a glance"}</span>
          </div>
        </div>
        {"\n        "}
      </div>
      {"\n      "}
    </motion.section>
  );
}

function HomeSection08() {
  return (
    <motion.section className={"section detail-section page-width"} id={"pos"} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.03 }} transition={{ duration: 0.55, ease: "easeOut" }}>
      {"\n        "}
      <div className={"detail-copy reveal"}>
        <p className={"eyebrow"}>
          <span className={"eyebrow-line"} />
          {" A COUNTER THAT KEEPS ITS FLOW"}
        </p>
        <h2>
          {"Make the next sale"}
          <br />
          {"feel like the easy part."}
        </h2>
        <p>
          {"Bring quick item search, barcode workflows and flexible payment recording into a focused point-of-sale experience."}
        </p>
        <ul className={"check-list"}>
          <li>
            {"Fast product lookup and barcode scanning"}
          </li>
          <li>
            {"Clear cart and checkout summary"}
          </li>
          <li>
            {"Multiple payment method records"}
          </li>
          <li>
            {"Sales history ready to review"}
          </li>
        </ul>
        <Link className={"text-link"} href={"/book-demo"}>
          {"See a sample checkout "}
          <span>
            {"→"}
          </span>
        </Link>
      </div>
      {"\n        "}
      <div className={"detail-visual counter-visual reveal"}>
        <div className={"pos-terminal"}>
          <div className={"pos-terminal-head"}>
            <span className={"pos-brand"}>
              <Image src={"/assets/images/boult-logo.jpeg"} alt={""} width={512} height={512} />
              <b>{"BOULT"}</b>
            </span>
            <span className={"pos-sample-tag"}>{"ILLUSTRATIVE SALE"}</span>
            <span className={"pos-sale-state"}><i />{"New sale"}</span>
          </div>
          <div className={"pos-terminal-body"}>
            <div className={"pos-basket"}>
              <div className={"pos-basket-heading"}>
                <span><small>{"CURRENT ORDER"}</small><b>{"Items for this sale"}</b></span>
                <span className={"pos-item-count"}>{"4 items"}</span>
              </div>
              <div className={"pos-search"}><i />{"Search or scan an item"}</div>
              <div className={"pos-list-head"}>
                <span>{"PRODUCT"}</span><span>{"QTY"}</span><span>{"PRICE"}</span>
              </div>
              <div className={"pos-line-item"}>
                <span className={"pos-product-swatch product-swatch-tote"} />
                <span className={"pos-product-name"}><b>{"Canvas tote"}</b><small>{"Natural"}</small></span>
                <span className={"pos-quantity"}>{"1"}</span>
                <b className={"pos-line-price"}>{"₹590"}</b>
              </div>
              <div className={"pos-line-item"}>
                <span className={"pos-product-swatch product-swatch-journal"} />
                <span className={"pos-product-name"}><b>{"Daily journal"}</b><small>{"Sand"}</small></span>
                <span className={"pos-quantity"}>{"2"}</span>
                <b className={"pos-line-price"}>{"₹640"}</b>
              </div>
              <div className={"pos-line-item"}>
                <span className={"pos-product-swatch product-swatch-organiser"} />
                <span className={"pos-product-name"}><b>{"Desk organiser"}</b><small>{"Oak"}</small></span>
                <span className={"pos-quantity"}>{"1"}</span>
                <b className={"pos-line-price"}>{"₹840"}</b>
              </div>
            </div>
            <aside className={"pos-checkout"}>
              <span className={"pos-checkout-title"}>{"BILL SUMMARY"}</span>
              <span className={"pos-summary-row"}><span>{"Subtotal"}</span><b>{"₹2,070"}</b></span>
              <span className={"pos-summary-row"}><span>{"Discount"}</span><b>{"₹0"}</b></span>
              <span className={"pos-summary-total"}><span>{"Total due"}</span><b>{"₹2,070"}</b></span>
              <span className={"pos-payment-button"}>{"Continue to payment"}<i>{"→"}</i></span>
              <span className={"pos-payment-note"}><i />{"Payment method selected at checkout"}</span>
            </aside>
          </div>
          <div className={"pos-terminal-foot"}>
            <span>{"SAMPLE DATA · NO CUSTOMER DETAILS"}</span>
            <span>{"Counter preview"}</span>
          </div>
        </div>
      </div>
      {"\n      "}
    </motion.section>
  );
}

function HomeSection09() {
  return (
    <motion.section className={"tax-section"} id={"tax"} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.03 }} transition={{ duration: 0.55, ease: "easeOut" }}>
      {"\n        "}
      <div className={"page-width tax-inner"}>
        {"\n          "}
        <div className={"tax-copy reveal"}>
          <p className={"eyebrow"}>
            <span className={"eyebrow-line"} />
            {" GST & TAX REPORTING"}
          </p>
          <h2>
            {"Keep the paperwork"}
            <br />
            {"in its place."}
          </h2>
          <p>
            {"Bring invoice information and tax summaries into a more organised routine. Review what has been recorded before your next business check-in."}
          </p>
          <Link className={"button button-dark"} href={"/book-demo"}>
            {"See reporting views "}
            <span>
              {"↗"}
            </span>
          </Link>
        </div>
        {"\n          "}
        <div className={"tax-report reveal"}>
          <div className={"tax-report-top"}>
            <HomeVisualBrand compact />
            <span className={"tax-report-sample"}>{"ILLUSTRATIVE REPORT"}</span>
          </div>
          <div className={"tax-report-title"}>
            <div>
              <small>
                {"GST OVERVIEW"}
              </small>
              <b>
                {"Sales summary"}
              </b>
            </div>
            <span>
              {"Oct—Nov 2026⌄"}
            </span>
          </div>
          <div className={"tax-total-row"}>
            <div>
              <small>
                {"TAXABLE SALES"}
              </small>
              <b>
                {"₹ 3,42,800"}
              </b>
            </div>
            <div>
              <small>
                {"TAX RECORDED"}
              </small>
              <b>
                {"₹ 51,420"}
              </b>
            </div>
            <div>
              <small>
                {"INVOICES"}
              </small>
              <b>
                {"126"}
              </b>
            </div>
          </div>
          <div className={"tax-documents"} aria-label={"Illustrative tax documents"}>
            <span>{"Invoices"}</span>
            <span>{"Tax entries"}</span>
            <span>{"GST report"}</span>
          </div>
          <div className={"tax-chart"}>
            <div className={"tax-chart-grid"}>
              <i />
              <i />
              <i />
              <i />
            </div>
            <div className={"tax-chart-bars"}>
              <i style={{height:"45%"}} />
              <i style={{height:"56%"}} />
              <i style={{height:"40%"}} />
              <i style={{height:"73%"}} />
              <i style={{height:"62%"}} />
              <i style={{height:"87%"}} />
              <i style={{height:"71%"}} />
              <i style={{height:"98%"}} />
              <i style={{height:"77%"}} />
              <i style={{height:"90%"}} />
            </div>
          </div>
          <div className={"tax-chart-labels"}>
            <span>
              {"01 OCT"}
            </span>
            <span>
              {"15 OCT"}
            </span>
            <span>
              {"01 NOV"}
            </span>
            <span>
              {"24 NOV"}
            </span>
          </div>
          <div className={"tax-footnote"}>
            <span>
              <i />
              {" Sales activity"}
            </span>
            <span>
              {"Example figures for display"}
            </span>
          </div>
        </div>
        {"\n        "}
      </div>
      {"\n      "}
    </motion.section>
  );
}

function HomeSection10() {
  return (
    <motion.section className={"section feature-list-section page-width"} id={"compare"} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.03 }} transition={{ duration: 0.55, ease: "easeOut" }}>
      {"\n        "}
      <div className={"split-heading reveal"}>
        <div>
          <p className={"eyebrow"}>
            <span className={"eyebrow-line"} />
            {" THE USEFUL DETAILS"}
          </p>
          <h2>
            {"Small tools."}
            <br />
            {"Big-picture clarity."}
          </h2>
        </div>
        <p>
          {"Explore a connected set of everyday capabilities, designed to keep work visible across your business."}
        </p>
      </div>
      {"\n        "}
      <div className={"capability-grid"} id={"guide"}>
        {"\n          "}
        <article className={"capability-card capability-card-layered reveal"}>
          <div className={"capability-card-head"}>
            <span className={"capability-symbol"}>{"01"}</span>
            <span className={"capability-icon"}><ReceiptText size={21} strokeWidth={1.7} aria-hidden={"true"} /></span>
          </div>
          <div className={"capability-card-content"}>
            <h3>{"Sell with confidence"}</h3>
            <p>{"Invoices, POS, e-invoicing and E-Way Bill workflows with clear payment status."}</p>
            <div className={"capability-tags"}>
              <span>{"GST billing"}</span>
              <span>{"Invoice sharing"}</span>
              <span>{"POS"}</span>
              <span>{"E-Invoicing"}</span>
              <span>{"E-Way Bill"}</span>
            </div>
          </div>
        </article>
        {"\n          "}
        <article className={"capability-card capability-card-split reveal"}>
          <div className={"capability-card-head"}>
            <span className={"capability-symbol"}>{"02"}</span>
            <span className={"capability-icon"}><Boxes size={21} strokeWidth={1.7} aria-hidden={"true"} /></span>
          </div>
          <div className={"capability-card-content"}>
            <h3>{"Stay close to stock"}</h3>
            <p>{"Organise products, barcode details, purchase records and supplier information."}</p>
            <div className={"capability-tags"}>
              <span>{"Inventory"}</span>
              <span>{"Barcode"}</span>
              <span>{"Purchases"}</span>
              <span>{"Suppliers"}</span>
            </div>
          </div>
        </article>
        {"\n          "}
        <article className={"capability-card capability-card-editorial reveal"}>
          <div className={"capability-card-head"}>
            <span className={"capability-symbol"}>{"03"}</span>
            <span className={"capability-icon"}><ChartNoAxesCombined size={21} strokeWidth={1.7} aria-hidden={"true"} /></span>
          </div>
          <div className={"capability-card-content"}>
            <h3>{"Keep accounts tidy"}</h3>
            <p>{"Follow customer records, expenses, receivables, payables and financial summaries."}</p>
            <div className={"capability-tags"}>
              <span>{"Accounting"}</span>
              <span>{"Expenses"}</span>
              <span>{"Payments"}</span>
              <span>{"Financial reports"}</span>
            </div>
          </div>
        </article>
        {"\n          "}
        <article className={"capability-card capability-card-floating reveal"}>
          <div className={"capability-card-head"}>
            <span className={"capability-symbol"}>{"04"}</span>
            <span className={"capability-icon"}><Users size={21} strokeWidth={1.7} aria-hidden={"true"} /></span>
          </div>
          <div className={"capability-card-content"}>
            <h3>{"Make room to grow"}</h3>
            <p>{"Explore a concept for shared team access, cloud backup, multiple devices and business analytics."}</p>
            <div className={"capability-tags"}>
              <span>{"Multi-user"}</span>
              <span>{"Cloud backup"}</span>
              <span>{"Multi-device"}</span>
              <span>{"Analytics"}</span>
            </div>
          </div>
        </article>
        {"\n        "}
      </div>
      {"\n      "}
    </motion.section>
  );
}

function HomeSection11() {
  return (
    <motion.section className={"walkthrough-section"} id={"walkthrough"} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.03 }} transition={{ duration: 0.55, ease: "easeOut" }}>
      {"\n        "}
      <div className={"page-width walkthrough-inner"}>
        {"\n          "}
        <div className={"walkthrough-copy reveal"}>
          <p className={"eyebrow eyebrow-light"}>
            <span className={"eyebrow-line"} />
            {" TAKE A LOOK AROUND"}
          </p>
          <h2>
            {"A little tour"}
            <br />
            {"goes a long way."}
          </h2>
          <p>
            {"Explore a sample BOULT workspace with illustrative information. See how a sale, stock update and summary can sit together."}
          </p>
          <button className={"button button-primary"} type={"button"} data-dialog={"walkthrough"}>
            {"Open the workspace tour "}
            <span>
              {"↗"}
            </span>
          </button>
          <span className={"walkthrough-note"}>
            {"Interactive preview · no account required"}
          </span>
        </div>
        {"\n          "}
        <button className={"walkthrough-preview reveal"} type={"button"} data-dialog={"walkthrough"} aria-label={"Open the interactive BOULT workspace preview"}>
          <div className={"workspace-showcase"} aria-hidden={true}>
            <div className={"workspace-chrome"}>
              <span className={"workspace-brand"}>
                <Image src={"/assets/images/boult-logo.jpeg"} alt={""} width={512} height={512} />
                <b>{"BOULT"}</b>
              </span>
              <span className={"workspace-view-name"}>{"Business overview"}</span>
              <span className={"workspace-sample-tag"}>{"ILLUSTRATIVE VIEW"}</span>
            </div>
            <div className={"workspace-shell"}>
              <div className={"workspace-rail"}>
                <span className={"workspace-rail-active"}><i /></span>
                <span><i /></span>
                <span><i /></span>
                <span><i /></span>
                <span><i /></span>
              </div>
              <div className={"workspace-main"}>
                <div className={"workspace-page-heading"}>
                  <span><small>{"OVERVIEW"}</small><b>{"The business, in one view"}</b></span>
                  <span className={"workspace-date-tag"}>{"Sample data"}</span>
                </div>
                <div className={"workspace-stat-grid"}>
                  <div className={"workspace-stat"}>
                    <small>{"SALES SUMMARY"}</small><b>{"₹12,840"}</b><span>{"Illustrative total"}</span>
                  </div>
                  <div className={"workspace-stat"}>
                    <small>{"BILLS RECORDED"}</small><b>{"14"}</b><span>{"Sample count"}</span>
                  </div>
                  <div className={"workspace-stat workspace-stat-alert"}>
                    <small>{"STOCK TO REVIEW"}</small><b>{"3 items"}</b><span>{"Example alert"}</span>
                  </div>
                </div>
                <div className={"workspace-module-grid"}>
                  <div className={"workspace-sales-module"}>
                    <div className={"workspace-module-heading"}>
                      <span><small>{"SALES"}</small><b>{"Activity"}</b></span>
                      <span>{"Sample period"}</span>
                    </div>
                    <div className={"workspace-chart"} aria-hidden={true}>
                      <i /><i /><i /><i /><i /><i /><i />
                    </div>
                    <div className={"workspace-chart-labels"}><span>{"M"}</span><span>{"T"}</span><span>{"W"}</span><span>{"T"}</span><span>{"F"}</span><span>{"S"}</span><span>{"S"}</span></div>
                  </div>
                  <div className={"workspace-activity-module"}>
                    <div className={"workspace-module-heading"}>
                      <span><small>{"BUSINESS ACTIVITY"}</small><b>{"Recent updates"}</b></span>
                    </div>
                    <div className={"workspace-activity-row"}><i className={"activity-mark activity-mark-billing"} /><span><b>{"Bill saved"}</b><small>{"Illustrative entry"}</small></span></div>
                    <div className={"workspace-activity-row"}><i className={"activity-mark activity-mark-stock"} /><span><b>{"Stock adjusted"}</b><small>{"Illustrative entry"}</small></span></div>
                    <div className={"workspace-activity-row"}><i className={"activity-mark activity-mark-report"} /><span><b>{"Report prepared"}</b><small>{"Illustrative entry"}</small></span></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <span className={"preview-play"}>
            <span>{"▶"}</span>
            {" EXPLORE PREVIEW"}
          </span>
        </button>
        {"\n        "}
      </div>
      {"\n      "}
    </motion.section>
  );
}

function HomeSection12() {
  return (
    <motion.section className={"section benefits-section page-width"} id={"support"} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.03 }} transition={{ duration: 0.55, ease: "easeOut" }}>
      {"\n        "}
      <div className={"section-heading centered reveal"}>
        <p className={"eyebrow"}>
          <span className={"eyebrow-line"} />
          {" WHY BOULT"}
        </p>
        <h2>
          {"Built around the"}
          <br />
          {"way work really happens."}
        </h2>
        <p>
          {"Thoughtful everyday tools should feel like a steady hand, not another thing to manage."}
        </p>
      </div>
      {"\n        "}
      <div className={"benefit-grid"}>
        {"\n          "}
        <article className={"benefit-card reveal"}>
          <div className={"benefit-card-visual"}>
            <Image
              className={"benefit-card-image"}
              src={"/assets/images/solutions-reports.webp"}
              alt={"A business dashboard displayed on a laptop screen"}
              width={1200}
              height={800}
              sizes={"(max-width: 600px) calc(100vw - 34px), (max-width: 1100px) 46vw, 24vw"}
            />
          </div>
          <div className={"benefit-card-copy"}>
            <h3>{"One connected view"}</h3>
            <p>{"Keep sales, items and account details closer to the decisions they support."}</p>
          </div>
        </article>
        {"\n          "}
        <article className={"benefit-card reveal"}>
          <div className={"benefit-card-visual"}>
            <Image
              className={"benefit-card-image"}
              src={"/assets/images/solutions-inventory.webp"}
              alt={"Symmetrically organized inventory shelves in a warehouse"}
              width={1200}
              height={800}
              sizes={"(max-width: 600px) calc(100vw - 34px), (max-width: 1100px) 46vw, 24vw"}
            />
          </div>
          <div className={"benefit-card-copy"}>
            <h3>{"Clear by design"}</h3>
            <p>{"Give busy teams a direct path to the information they need today."}</p>
          </div>
        </article>
        {"\n          "}
        <article className={"benefit-card reveal"}>
          <div className={"benefit-card-visual"}>
            <Image
              className={"benefit-card-image"}
              src={"/assets/images/solutions-sales.webp"}
              alt={"A person using a laptop to complete an online payment"}
              width={1200}
              height={800}
              sizes={"(max-width: 600px) calc(100vw - 34px), (max-width: 1100px) 46vw, 24vw"}
            />
          </div>
          <div className={"benefit-card-copy"}>
            <h3>{"Ready for your rhythm"}</h3>
            <p>{"Move between counter work, follow-ups and reporting in one workspace."}</p>
          </div>
        </article>
        {"\n          "}
        <article className={"benefit-card reveal"}>
          <div className={"benefit-card-visual"}>
            <Image
              className={"benefit-card-image"}
              src={"/assets/images/home-service-team.webp"}
              alt={"Colleagues collaborating around laptops in a shared office"}
              width={1200}
              height={800}
              sizes={"(max-width: 600px) calc(100vw - 34px), (max-width: 1100px) 46vw, 24vw"}
            />
          </div>
          <div className={"benefit-card-copy"}>
            <h3>{"Made for teams"}</h3>
            <p>{"Keep business context accessible across roles and devices."}</p>
          </div>
        </article>
        {"\n        "}
      </div>
      <div className="benefits-photo-story reveal">
        <BusinessPhoto
          className="benefits-photo-story-image"
          src="/assets/images/home-why-business-team.webp"
          alt="Team members collaborating around a laptop"
        />
        <div>
          <p className="eyebrow"><span className="eyebrow-line" /> MADE FOR EVERYDAY WORK</p>
          <h3>Keep the details close to the people who use them.</h3>
          <p>Business photography is illustrative; the software previews on this page use sample data.</p>
        </div>
      </div>
      {"\n      "}
    </motion.section>
  );
}

function HomeSection13() {
  return (
    <motion.section className={"principles-band"} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.03 }} transition={{ duration: 0.55, ease: "easeOut" }}>
      {"\n        "}
      <div className={"page-width principles-inner"}>
        {"\n          "}
        <div className={"principles-copy reveal"}>
          <p className={"eyebrow eyebrow-light"}>
            <span className={"eyebrow-line"} />
            {" A BETTER BUSINESS ROUTINE"}
          </p>
          <h2>
            {"Not more noise."}
            <br />
            <em>
              {"More know-how."}
            </em>
          </h2>
          <p>
            {"BOULT brings practical tools into one considered flow, so you can spend less time piecing together the day and more time moving it forward."}
          </p>
          <Link className={"button button-primary"} href={"#features"}>
            {"Explore the workspace "}
            <span>
              {"↗"}
            </span>
          </Link>
        </div>
        {"\n          "}
        <div className={"workflow-visual reveal"} aria-hidden={"true"}>
          <div className={"workflow-visual-head"}>
            <span className={"workflow-brand"}>
              <Image src={"/assets/images/boult-logo.jpeg"} alt={""} width={512} height={512} />
              <b>{"BOULT"}</b>
            </span>
            <span>{"BUSINESS WORKFLOW"}</span>
          </div>
          <div className={"workflow-steps"}>
            <div className={"workflow-step"}>
              <span className={"workflow-step-icon workflow-icon-billing"}>
                <svg viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={1.7}>
                  <path d={"M6 3h12v18l-3-2-3 2-3-2-3 2V3Z"} />
                  <path d={"M9 8h6M9 12h6M9 16h3"} />
                </svg>
              </span>
              <small>{"01"}</small>
              <b>{"Billing"}</b>
            </div>
            <span className={"workflow-connector"}>{"→"}</span>
            <div className={"workflow-step"}>
              <span className={"workflow-step-icon workflow-icon-inventory"}>
                <svg viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={1.7}>
                  <path d={"m12 3 9 5-9 5-9-5 9-5Z"} />
                  <path d={"m3 8 9 5 9-5M3 8v9l9 5 9-5V8M12 13v9"} />
                </svg>
              </span>
              <small>{"02"}</small>
              <b>{"Inventory"}</b>
            </div>
            <span className={"workflow-connector"}>{"→"}</span>
            <div className={"workflow-step"}>
              <span className={"workflow-step-icon workflow-icon-sales"}>
                <svg viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={1.7}>
                  <path d={"M4 19V5M4 19h17"} />
                  <path d={"m7 15 4-4 3 2 6-7"} />
                  <path d={"M16 6h4v4"} />
                </svg>
              </span>
              <small>{"03"}</small>
              <b>{"Sales"}</b>
            </div>
            <span className={"workflow-connector"}>{"→"}</span>
            <div className={"workflow-step"}>
              <span className={"workflow-step-icon workflow-icon-reports"}>
                <svg viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={1.7}>
                  <path d={"M4 20V4M4 20h17"} />
                  <path d={"M8 16v-4M12 16V8M16 16v-6M20 16V5"} />
                </svg>
              </span>
              <small>{"04"}</small>
              <b>{"Reports"}</b>
            </div>
          </div>
          <div className={"workflow-visual-foot"}>
            <span><i />{"Connected business steps"}</span>
            <span>{"Illustrative workflow"}</span>
          </div>
        </div>
        {"\n        "}
      </div>
      {"\n      "}
    </motion.section>
  );
}

function HomeSection14() {
  return (
    <motion.section className={"section stories-section page-width"} id={"stories"} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.03 }} transition={{ duration: 0.55, ease: "easeOut" }}>
      {"\n        "}
      <div className={"split-heading reveal"}>
        <div>
          <p className={"eyebrow"}>
            <span className={"eyebrow-line"} />
            {" EVERYDAY WORKFLOWS"}
          </p>
          <h2>
            {"See the work"}
            <br />
            {"from another angle."}
          </h2>
        </div>
        <p>
          {"Illustrative scenarios show how different roles can use one shared workspace. These are examples, not customer endorsements."}
        </p>
      </div>
      {"\n        "}
      <div className={"story-carousel reveal"}>
        {"\n          "}
        <div className={"story-track"} aria-live={"polite"}>
          {"\n            "}
          <article className={"story-card is-active"}>
            <span className={"story-type"}>
              {"THE SHOP OWNER"}
            </span>
            <span className={"story-quote-mark"}>
              {"“"}
            </span>
            <h3>
              {"One place to check what sold, what is due and what needs a reorder."}
            </h3>
            <div className={"story-person"}>
              <span className={"story-avatar avatar-one"}>
                {"01"}
              </span>
              <span>
                <b>
                  {"A typical retail workflow"}
                </b>
                <small>
                  {"Illustrative scenario"}
                </small>
              </span>
            </div>
          </article>
          {"\n            "}
          <article className={"story-card"}>
            <span className={"story-type"}>
              {"THE ACCOUNTS LEAD"}
            </span>
            <span className={"story-quote-mark"}>
              {"“"}
            </span>
            <h3>
              {"Payment context beside the invoice makes follow-ups feel more considered."}
            </h3>
            <div className={"story-person"}>
              <span className={"story-avatar avatar-two"}>
                {"02"}
              </span>
              <span>
                <b>
                  {"A typical finance workflow"}
                </b>
                <small>
                  {"Illustrative scenario"}
                </small>
              </span>
            </div>
          </article>
          {"\n            "}
          <article className={"story-card"}>
            <span className={"story-type"}>
              {"THE STORE TEAM"}
            </span>
            <span className={"story-quote-mark"}>
              {"“"}
            </span>
            <h3>
              {"Item lookup and stock details are close to the work happening at the counter."}
            </h3>
            <div className={"story-person"}>
              <span className={"story-avatar avatar-three"}>
                {"03"}
              </span>
              <span>
                <b>
                  {"A typical point-of-sale workflow"}
                </b>
                <small>
                  {"Illustrative scenario"}
                </small>
              </span>
            </div>
          </article>
          {"\n          "}
        </div>
        {"\n          "}
        <div className={"story-controls"}>
          <span className={"story-counter"}>
            <b>
              {"01"}
            </b>
            {" / 03"}
          </span>
          <div className={"story-dots"} role={"group"} aria-label={"Choose a workflow example"}>
            <button className={"story-dot is-active"} type={"button"} aria-label={"Show workflow 1"} aria-pressed={"true"} data-story={"0"} />
            <button className={"story-dot"} type={"button"} aria-label={"Show workflow 2"} aria-pressed={"false"} data-story={"1"} />
            <button className={"story-dot"} type={"button"} aria-label={"Show workflow 3"} aria-pressed={"false"} data-story={"2"} />
          </div>
          <div className={"story-arrows"}>
            <button type={"button"} aria-label={"Previous workflow"} data-story-step={"-1"}>
              {"←"}
            </button>
            <button type={"button"} aria-label={"Next workflow"} data-story-step={"1"}>
              {"→"}
            </button>
          </div>
        </div>
        {"\n        "}
      </div>
      {"\n      "}
    </motion.section>
  );
}

type FAQQuestion = {
  id: string;
  question: string;
  answer: ReactNode;
};

const faqRows: { direction: "left" | "right"; label: string; questions: FAQQuestion[] }[] = [
  {
    direction: "left",
    label: "First row of frequently asked questions",
    questions: [
      {
        id: "what-is-boult",
        question: "What is BOULT Business Systems?",
        answer: <>BOULT is presented here as a business workspace concept for billing, invoicing, point of sale, inventory, purchases, customers, expenses and reports. This website is an illustrative frontend preview, not a live connected product.</>,
      },
      {
        id: "who-can-use-boult",
        question: "Who can use BOULT?",
        answer: <>The site shows example workflows for businesses such as retail, wholesale, food and dining, and services. These examples describe the preview; they do not confirm product availability or suitability for a particular business.</>,
      },
      {
        id: "billing-workflow",
        question: "How does billing work?",
        answer: <>The preview illustrates invoice creation and billing workflows with sample records. It is not connected to a live invoicing service, so transactions cannot be processed here.</>,
      },
      {
        id: "inventory-management",
        question: "Can I manage inventory?",
        answer: <>The sample screens show item and stock workflows, along with purchase examples. This website does not connect to live inventory or stock data.</>,
      },
      {
        id: "gst-billing",
        question: "Does BOULT support GST billing?",
        answer: <>GST-related billing appears in the sample screens, but this frontend does not verify tax rules, filings, or compliance. Confirm supported GST capabilities before relying on them.</>,
      },
      {
        id: "sales-tracking",
        question: "Can I track sales?",
        answer: <>The preview includes example sales and payment records. The figures are illustrative and are not connected to real transactions.</>,
      },
    ],
  },
  {
    direction: "right",
    label: "Second row of frequently asked questions",
    questions: [
      {
        id: "purchase-management",
        question: "Can I manage purchases?",
        answer: <>The sample workflows include purchase and supplier records. They are illustrative only; no live purchasing data or service is connected to this website.</>,
      },
      {
        id: "business-reports",
        question: "Can I view business reports?",
        answer: <>The product-tour screens include illustrative reports and dashboard views. Their example figures are fictional, and no live business data is available here.</>,
      },
      {
        id: "multiple-users",
        question: "Can multiple users access the system?",
        answer: <>This preview does not implement live user accounts, roles, or shared sessions, so multi-user access is not demonstrated. Confirm whether it is available before relying on it.</>,
      },
      {
        id: "getting-started",
        question: "How do I get started?",
        answer: <>Visit the <Link href={"/resources/getting-started"}>Getting Started guide</Link> to explore the sample workflows. It does not create a live BOULT account.</>,
      },
      {
        id: "contact-support",
        question: "How can I contact support?",
        answer: <>This project has no configured support desk, email address, or message service. The <Link href={"/support"}>Support page</Link> explains which resources are available in this preview.</>,
      },
      {
        id: "request-demo",
        question: "Can I request a product demo?",
        answer: <>The <Link href={"/book-demo"}>Book Demo page</Link> contains a frontend-only form; it does not send or store requests. A demo cannot be requested through this preview.</>,
      },
    ],
  },
];

function HomeSection15() {
  const [selectedQuestion, setSelectedQuestion] = useState<FAQQuestion | null>(null);
  const questionButtonRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const renderQuestions = (questions: FAQQuestion[], isDuplicate: boolean) => questions.map((question) => (
    <button
      key={`${question.id}-${isDuplicate ? "duplicate" : "primary"}`}
      ref={isDuplicate ? undefined : (button) => { questionButtonRefs.current[question.id] = button; }}
      className={`faq-question-pill${selectedQuestion?.id === question.id ? " is-selected" : ""}`}
      type={"button"}
      aria-pressed={selectedQuestion?.id === question.id}
      aria-controls={"faq-answer-panel"}
      tabIndex={isDuplicate ? -1 : undefined}
      onClick={() => setSelectedQuestion(question)}
    >
      {question.question}
    </button>
  ));

  const closeAnswer = () => {
    if (selectedQuestion) questionButtonRefs.current[selectedQuestion.id]?.focus();
    setSelectedQuestion(null);
  };

  return (
    <motion.section
      className={"section faq-section"}
      id={"faq"}
      aria-labelledby={"home-faq-heading"}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.03 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
    >
      <div className={"page-width faq-inner"}>
        <div className={"faq-intro reveal"}>
          <p className={"eyebrow"}>
            <span className={"eyebrow-line"} />
            {" FREQUENTLY ASKED QUESTIONS"}
          </p>
          <h2 id={"home-faq-heading"}>A Few Things You Might Be Wondering.</h2>
          <p>Everything you need to know about BOULT Business Systems and how it helps simplify your everyday business operations.</p>
        </div>
        <div className={"faq-marquees reveal"}>
          {faqRows.map((row) => (
            <div
              key={row.direction}
              className={`faq-marquee faq-marquee-${row.direction}`}
              role={"group"}
              aria-label={row.label}
            >
              <div className={"faq-marquee-track"}>
                <div className={"faq-marquee-group"}>
                  {renderQuestions(row.questions, false)}
                </div>
                <div className={"faq-marquee-group"} aria-hidden={"true"}>
                  {renderQuestions(row.questions, true)}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div
          id={"faq-answer-panel"}
          className={`faq-answer-shell${selectedQuestion ? " is-open" : ""}`}
          role={"region"}
          aria-live={"polite"}
          aria-atomic={"true"}
          aria-labelledby={"faq-answer-heading"}
          aria-hidden={!selectedQuestion}
          inert={!selectedQuestion}
        >
          <div className={"faq-answer-content"}>
            {selectedQuestion && (
              <div className={"faq-answer-panel"}>
                <div className={"faq-answer-heading"}>
                  <h3 id={"faq-answer-heading"}>{selectedQuestion.question}</h3>
                  <button className={"faq-answer-close"} type={"button"} aria-label={"Close answer"} onClick={closeAnswer}>
                    <span aria-hidden={"true"}>×</span>
                  </button>
                </div>
                <p className={"faq-answer-copy"}>{selectedQuestion.answer}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.section>
  );
}

function HomeSection16() {
  return (
    <motion.section className={"section device-section page-width"} id={"multi-platform"} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.03 }} transition={{ duration: 0.55, ease: "easeOut" }}>
      {"\n        "}
      <div className={"device-copy reveal"}>
        <p className={"eyebrow"}>
          <span className={"eyebrow-line"} />
          {" YOUR WORK, WHERE YOU ARE"}
        </p>
        <h2>
          {"A clear view,"}
          <br />
          {"on the move."}
        </h2>
        <p>
          {"From a wide desktop workspace to a quick mobile check-in, BOULT's interface adapts to the screen in front of you."}
        </p>
        
        <Link className={"text-link"} href={"#features"}>
          {"Explore the workspace "}
          <span>
            {"→"}
          </span>
        </Link>
      </div>
      <div className={"device-art reveal"} aria-label={"Responsive desktop and mobile dashboard illustration"}>
        <div className={"device-desktop"}>
          <div className={"device-window-top"}>
            <i />
            <i />
            <i />
            <span className={"device-window-context"}>{"BUSINESS OVERVIEW"}</span>
          </div>
          <div className={"device-screen"}>
            <div className={"device-brand-bar"}>
              <HomeVisualBrand />
              <span>{"ILLUSTRATIVE WORKSPACE"}</span>
            </div>
            <div className={"device-screen-head"}>
              <span>
                <small>
                  {"MONDAY, 24 NOVEMBER"}
                </small>
                <b>
                  {"Your business at a glance"}
                </b>
              </span>
              <i>
                {"Today⌄"}
              </i>
            </div>
            <div className={"device-stats"}>
              <span>
                <small>
                  {"SALES"}
                </small>
                <b>
                  {"₹ 48,260"}
                </b>
              </span>
              <span>
                <small>
                  {"OPEN INVOICES"}
                </small>
                <b>
                  {"12"}
                </b>
              </span>
              <span>
                <small>
                  {"ITEMS IN VIEW"}
                </small>
                <b>
                  {"248"}
                </b>
              </span>
            </div>
            <div className={"device-chart"}>
              <i style={{height:"42%"}} />
              <i style={{height:"61%"}} />
              <i style={{height:"53%"}} />
              <i style={{height:"76%"}} />
              <i style={{height:"67%"}} />
              <i style={{height:"92%"}} />
              <i style={{height:"80%"}} />
              <i style={{height:"100%"}} />
              <i style={{height:"74%"}} />
              <i style={{height:"88%"}} />
              <i style={{height:"64%"}} />
              <i style={{height:"95%"}} />
            </div>
            <div className={"device-lines"}>
              <span>
                {"Recent activity"}
              </span>
              <i />
              <i />
              <i />
            </div>
          </div>
        </div>
        <div className={"device-phone"}>
          <div className={"phone-speaker"} />
          <div className={"phone-screen"}>
            <div className={"phone-head"}>
              <HomeVisualBrand compact />
              <i>
                {"•••"}
              </i>
            </div>
            <small>
              {"YOUR BUSINESS"}
            </small>
            <b>
              {"Good morning."}
            </b>
            <div className={"phone-stat"}>
              <small>
                {"SALES TODAY"}
              </small>
              <strong>
                {"₹ 48,260"}
              </strong>
              <span>
                {"↗   Overview"}
              </span>
            </div>
            <div className={"phone-list"}>
              <span>
                {"Recent activity"}
              </span>
              <i>
                <em>
                  {"INV"}
                </em>
                <b>
                  {"Invoice saved"}
                  <small>
                    {"BL-1048 · Today"}
                  </small>
                </b>
              </i>
              <i>
                <em>
                  {"ST"}
                </em>
                <b>
                  {"Stock updated"}
                  <small>
                    {"Canvas tote · Today"}
                  </small>
                </b>
              </i>
            </div>
            <div className={"phone-nav"}>
              <i>
                {"⌂"}
              </i>
              <i>
                {"▤"}
              </i>
              <i>
                {"◫"}
              </i>
              <i>
                {"◎"}
              </i>
            </div>
          </div>
        </div>
      </div>
      {"\n      "}
    </motion.section>
  );
}

function HomeSection17() {
  return (
    <motion.section className={"app-cta"} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.03 }} transition={{ duration: 0.55, ease: "easeOut" }}>
      {"\n        "}
      <div className={"page-width app-cta-inner"}>
        {"\n          "}
        <div className={"app-cta-copy reveal"}>
          <p className={"eyebrow eyebrow-light"}>
            <span className={"eyebrow-line"} />
            {" KEEP YOUR BUSINESS CLOSE"}
          </p>
          <h2>
            {"Your next step"}
            <br />
            {"starts with a clearer view."}
          </h2>
          <p>
            {"Explore the BOULT workspace or talk through the business routines you want to bring together."}
          </p>
          <div className={"app-cta-actions"}>
            <Link className={"button button-primary"} href={"/trial"}>
              {"Start free trial "}
              <span>
                {"↗"}
              </span>
            </Link>
            <Link className={"button button-light-outline"} href={"/book-demo"}>
              {"Book a demo"}
            </Link>
          </div>
        </div>
        {"\n          "}
        <div className={"app-cta-art reveal"} aria-hidden={"true"}>
          <div className={"business-glance"}>
            <div className={"business-glance-top"}>
              <span className={"glance-brand"}>
                <Image src={"/assets/images/boult-logo.jpeg"} alt={""} width={512} height={512} />
                <b>{"BOULT"}</b>
              </span>
              <span className={"glance-sample-tag"}><i />{"ILLUSTRATIVE DASHBOARD"}</span>
            </div>
            <div className={"business-glance-heading"}>
              <span><small>{"BUSINESS SNAPSHOT"}</small><b>{"Today at a glance"}</b></span>
              <span className={"glance-overview-chip"}>{"Overview"}</span>
            </div>
            <div className={"glance-metrics"}>
              <article className={"glance-metric glance-metric-sales"}>
                <small>{"SALES SUMMARY"}</small>
                <b>{"₹12,840"}</b>
                <span>{"Illustrative total"}</span>
                <i className={"glance-sparkline"} aria-hidden={true}><i /><i /><i /><i /><i /><i /></i>
              </article>
              <article className={"glance-metric"}>
                <small>{"OPEN INVOICES"}</small>
                <b>{"04"}</b>
                <span>{"Sample count"}</span>
                <i className={"glance-status-line"} aria-hidden={true} />
              </article>
              <article className={"glance-metric"}>
                <small>{"ITEMS TRACKED"}</small>
                <b>{"128"}</b>
                <span>{"Sample catalogue"}</span>
                <i className={"glance-status-line glance-status-line-sage"} aria-hidden={true} />
              </article>
              <article className={"glance-metric"}>
                <small>{"PAYMENTS LOGGED"}</small>
                <b>{"08"}</b>
                <span>{"Sample count"}</span>
                <i className={"glance-status-line glance-status-line-gold"} aria-hidden={true} />
              </article>
            </div>
            <div className={"glance-lower"}>
              <div className={"glance-workflow"}>
                <div className={"glance-module-heading"}><small>{"WORKFLOW"}</small><b>{"Daily overview"}</b></div>
                <span className={"glance-workflow-row"}><i className={"glance-workflow-dot dot-billing"} />{"Billing"}<b>{"Recorded"}</b></span>
                <span className={"glance-workflow-row"}><i className={"glance-workflow-dot dot-inventory"} />{"Inventory"}<b>{"Reviewed"}</b></span>
                <span className={"glance-workflow-row"}><i className={"glance-workflow-dot dot-reports"} />{"Reports"}<b>{"Ready"}</b></span>
              </div>
              <div className={"glance-activity"}>
                <div className={"glance-module-heading"}><small>{"ACTIVITY"}</small><b>{"Recent updates"}</b></div>
                <span><i className={"glance-activity-dot dot-billing"} /><b>{"Invoice saved"}</b><small>{"Illustrative entry"}</small></span>
                <span><i className={"glance-activity-dot dot-inventory"} /><b>{"Stock adjusted"}</b><small>{"Illustrative entry"}</small></span>
                <span><i className={"glance-activity-dot dot-reports"} /><b>{"Summary prepared"}</b><small>{"Illustrative entry"}</small></span>
              </div>
            </div>
          </div>
        </div>
        {"\n        "}
      </div>
      {"\n      "}
    </motion.section>
  );
}

export function HomeSections() {
  return (
    <main id="main">
      <HomeSection01 />
      <HomeSection03 />
      <HomeSection04 />
      <HomeSection07 />
      <HomeSection08 />
      <HomeSection09 />
      <HomeSection10 />
      <HomeSection11 />
      <HomeSection12 />
      <HomeSection13 />
      <HomeSection14 />
      <HomeSection15 />
      <HomeSection16 />
      <HomeSection17 />
    </main>
  );
}
