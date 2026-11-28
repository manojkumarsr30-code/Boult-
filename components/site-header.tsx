"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowUpRight, BriefcaseBusiness, ChevronDown, Hammer, Menu, Pill, Store, Truck, Utensils, X } from "lucide-react";
import type { LucideIcon } from "lucide-react";

type MenuItem = {
  label: string;
  detail: string;
  href: string;
  icon: LucideIcon | string;
};

type MenuDefinition = {
  id: "industries" | "solutions" | "resources";
  label: string;
  title: string;
  description: string;
  href: string;
  items: MenuItem[];
};

const menus: MenuDefinition[] = [
  {
    id: "industries",
    label: "Industries",
    title: "Every kind of business has its own rhythm.",
    description: "Keep the essentials together, whatever you sell.",
    href: "/industries",
    items: [
      { icon: Store, label: "Retail & fashion", detail: "Sales, stock and customer records", href: "/industries/retail" },
      { icon: Utensils, label: "Food & dining", detail: "Quick counters and clear daily totals", href: "/industries/food-dining" },
      { icon: Truck, label: "Wholesale", detail: "Purchases, parties and price lists", href: "/industries/wholesale" },
      { icon: BriefcaseBusiness, label: "Service teams", detail: "Invoices, expenses and follow-ups", href: "/industries/services" },
      { icon: Pill, label: "Pharmacy & wellness", detail: "Organised items and transactions", href: "/industries/pharmacy" },
      { icon: Hammer, label: "Hardware & more", detail: "Useful views for busy stores", href: "/industries/hardware" },
    ],
  },
  {
    id: "solutions",
    label: "Solutions",
    title: "Less switching. More clarity.",
    description: "Bring the everyday business loop into one place.",
    href: "/solutions",
    items: [
      { icon: "01", label: "Sell & bill", detail: "Invoices, POS and payment tracking", href: "/solutions/sell-bill" },
      { icon: "02", label: "Manage stock", detail: "Items, purchasing and movement", href: "/solutions/manage-stock" },
      { icon: "03", label: "Understand the numbers", detail: "Accounts, expenses and reports", href: "/solutions/accounts" },
      { icon: "04", label: "Stay tax organised", detail: "GST summaries and invoice details", href: "/solutions/tax" },
    ],
  },
  {
    id: "resources",
    label: "Resources",
    title: "Helpful ideas, right when you need them.",
    description: "Browse guides, answers and an interactive product tour.",
    href: "/resources",
    items: [
      { icon: "G", label: "Getting started", detail: "A simple guide to the workflow", href: "/resources/getting-started" },
      { icon: "?", label: "Frequently asked questions", detail: "Helpful answers, at a glance", href: "/resources/faqs" },
      { icon: "▶", label: "Product walkthrough", detail: "Explore a sample workspace", href: "/resources/product-tour" },
    ],
  },
];

const directLinks = [
  { label: "Features", href: "/features" },
  { label: "Compare", href: "/compare" },
];

function isActivePath(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

function BrandMark() {
  return <Image className="brand-emblem" src="/assets/images/boult-logo.jpeg" alt="" width={512} height={512} />;
}

export function SiteHeader() {
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<MenuDefinition["id"] | null>(null);

  function closeNavigation() {
    setOpenMenu(null);
    setMobileOpen(false);
  }

  function toggleMenu(menuId: MenuDefinition["id"]) {
    const isMobile = window.matchMedia("(max-width: 1100px)").matches;
    setOpenMenu((current) => isMobile && current === menuId ? null : menuId);
  }

  useEffect(() => {
    closeNavigation();
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen && !openMenu) return;
    const handleOutsideClick = (event: PointerEvent) => {
      if (event.target instanceof Node && !navRef.current?.contains(event.target)) closeNavigation();
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeNavigation();
    };
    document.addEventListener("pointerdown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [mobileOpen, openMenu]);

  return (
    <>
      <Link className="skip-link" href="#main">Skip to content</Link>
      <div className="announcement" role="region" aria-label="Business overview">
        <div className="announcement-track" aria-hidden="true">
          <span className="announcement-copy">🎉ALL-IN-ONE BILLING,INVENTORY &ACCOUNTS PLATFORM FOR FASTER BUSINESS GROWTH BUY NOW</span>
          <span className="announcement-copy">🎉ALL-IN-ONE BILLING,INVENTORY &ACCOUNTS PLATFORM FOR FASTER BUSINESS GROWTH BUY NOW</span>
        </div>
        <p className="sr-only">🎉ALL-IN-ONE BILLING,INVENTORY &ACCOUNTS PLATFORM FOR FASTER BUSINESS GROWTH BUY NOW.</p>
      </div>

      <header className="site-header">
        <nav className="main-nav" aria-label="Main navigation" ref={navRef}>
          <Link
            className="brand"
            href="/"
            aria-label="BOULT home"
            onClick={(event) => {
              closeNavigation();
              if (pathname === "/") {
                event.preventDefault();
                window.scrollTo({
                  top: 0,
                  behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
                });
              }
            }}
          >
            <BrandMark />
            <span className="brand-wordmark"><strong>BOULT</strong><small>BUSINESS SYSTEMS</small></span>
          </Link>

          <button
            className="mobile-menu-toggle"
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="primary-navigation"
            onClick={() => setMobileOpen((open) => !open)}
          >
            {mobileOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
            <span className="sr-only">{mobileOpen ? "Close navigation" : "Open navigation"}</span>
          </button>

          <div className={`nav-content${mobileOpen ? " is-open" : ""}`} id="primary-navigation">
            <ul className="nav-links">
              <li>
                <Link className={`nav-link${isActivePath(pathname, "/") ? " is-active" : ""}`} href="/" aria-current={pathname === "/" ? "page" : undefined} onClick={closeNavigation}>
                  Home
                </Link>
              </li>
              <li>
                <Link
                  className={`nav-link${isActivePath(pathname, "/about") ? " is-active" : ""}`}
                  href="/about"
                  aria-current={isActivePath(pathname, "/about") ? "page" : undefined}
                  onClick={closeNavigation}
                >
                  About Us
                </Link>
              </li>
              {menus.slice(0, 2).map((menu) => (
                <li
                  className={`nav-item${isActivePath(pathname, menu.href) ? " is-active" : ""}`}
                  key={menu.id}
                  onMouseEnter={() => {
                    if (!window.matchMedia("(max-width: 1100px)").matches) setOpenMenu(menu.id);
                  }}
                  onMouseLeave={() => {
                    if (!window.matchMedia("(max-width: 1100px)").matches) setOpenMenu(null);
                  }}
                >
                  <div className="nav-item-label">
                    <Link className={`nav-link${isActivePath(pathname, menu.href) ? " is-active" : ""}`} href={menu.href} aria-current={isActivePath(pathname, menu.href) ? "page" : undefined} onClick={closeNavigation}>
                      {menu.label}
                    </Link>
                    <button className="nav-menu-toggle" type="button" aria-label={`Toggle ${menu.label} menu`} aria-expanded={openMenu === menu.id} aria-controls={`menu-${menu.id}`} onClick={() => toggleMenu(menu.id)}>
                      <ChevronDown className="chevron" size={12} aria-hidden="true" />
                    </button>
                  </div>
                  <div className={`mega-menu${menu.id === "solutions" ? " solutions-menu" : ""}`} id={`menu-${menu.id}`} hidden={openMenu !== menu.id}>
                    <div className="mega-intro">
                      <span className="eyebrow">{menu.id === "industries" ? "MADE FOR THE DAY-TO-DAY" : "ONE CONNECTED WORKSPACE"}</span>
                      <h2>{menu.title}</h2>
                      <p>{menu.description}</p>
                    </div>
                    <div className="mega-grid">
                      {menu.items.map((item) => {
                        const Icon = typeof item.icon === "string" ? null : item.icon;
                        const textIcon = typeof item.icon === "string" ? item.icon : null;
                        return (
                          <Link href={item.href} key={item.href} onClick={closeNavigation}>
                            <span className="menu-icon">{Icon ? <Icon size={16} strokeWidth={1.7} aria-hidden="true" /> : textIcon}</span>
                            <span><b>{item.label}</b><small>{item.detail}</small></span>
                          </Link>
                        );
                      })}
                    </div>
                    <Link className="mega-footer" href={menu.href} onClick={closeNavigation}>
                      Explore {menu.label.toLowerCase()} <ArrowUpRight size={14} aria-hidden="true" />
                    </Link>
                  </div>
                </li>
              ))}
              {directLinks.slice(0, 2).map((link) => (
                <li key={link.href}>
                  <Link className={`nav-link${isActivePath(pathname, link.href) ? " is-active" : ""}`} href={link.href} aria-current={isActivePath(pathname, link.href) ? "page" : undefined} onClick={closeNavigation}>
                    {link.label}
                  </Link>
                </li>
              ))}
              {menus.slice(2).map((menu) => (
                <li
                  className={`nav-item resources-nav-item${isActivePath(pathname, menu.href) ? " is-active" : ""}`}
                  key={menu.id}
                  onMouseEnter={() => {
                    if (!window.matchMedia("(max-width: 1100px)").matches) setOpenMenu(menu.id);
                  }}
                  onMouseLeave={() => {
                    if (!window.matchMedia("(max-width: 1100px)").matches) setOpenMenu(null);
                  }}
                >
                  <div className="nav-item-label">
                    <Link className={`nav-link${isActivePath(pathname, menu.href) ? " is-active" : ""}`} href={menu.href} aria-current={isActivePath(pathname, menu.href) ? "page" : undefined} onClick={closeNavigation}>
                      {menu.label}
                    </Link>
                    <button className="nav-menu-toggle" type="button" aria-label={`Toggle ${menu.label} menu`} aria-expanded={openMenu === menu.id} aria-controls={`menu-${menu.id}`} onClick={() => toggleMenu(menu.id)}>
                      <ChevronDown className="chevron" size={12} aria-hidden="true" />
                    </button>
                  </div>
                  <div className="mega-menu compact-menu" id={`menu-${menu.id}`} hidden={openMenu !== menu.id}>
                    {menu.items.map((item) => {
                      const Icon = typeof item.icon === "string" ? null : item.icon;
                      const textIcon = typeof item.icon === "string" ? item.icon : null;
                      return (
                        <Link href={item.href} key={item.href} onClick={closeNavigation}>
                          <span className="menu-icon">{Icon ? <Icon size={16} strokeWidth={1.7} aria-hidden="true" /> : textIcon}</span>
                          <span><b>{item.label}</b><small>{item.detail}</small></span>
                        </Link>
                      );
                    })}
                  </div>
                </li>
              ))}
            </ul>
            <div className="nav-actions">
              <Link className="button button-small button-outline" href="/book-demo" onClick={closeNavigation}>
                Book a Demo <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </nav>
      </header>
    </>
  );
}
