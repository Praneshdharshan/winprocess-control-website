"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, Mail, Download, ChevronDown } from "lucide-react";
import { COMPANY, IMAGES } from "@/data/site";
import { useEnquiry } from "@/context/EnquiryContext";
import useScrollLock from "@/lib/useScrollLock";
import Logo from "@/components/Logo";
import ThemeToggle from "@/components/ThemeToggle";
import ProductsMegaMenu from "@/components/nav/ProductsMegaMenu";
import MobileProductTree from "@/components/nav/MobileProductTree";

const NAV = [
  { to: "/", label: "Home", testid: "nav-home-link" },
  { to: "/about", label: "About Us", testid: "nav-about-link" },
  { to: "/products", label: "Products", testid: "nav-products-link" },
  { to: "/contact", label: "Contact", testid: "nav-contact-link" },
];

const cls = (active) =>
  `rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
    active ? "bg-primary/10 text-primary" : "text-foreground/80 hover:bg-muted hover:text-foreground"
  }`;

export default function Header() {
  const { openEnquiry } = useEnquiry();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [treeOpen, setTreeOpen] = useState(false);

  useScrollLock(menuOpen);

  // Close every menu whenever the route changes.
  useEffect(() => {
    setMenuOpen(false);
    setMegaOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!megaOpen) return;
    const onKey = (e) => e.key === "Escape" && setMegaOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [megaOpen]);

  const isActive = (to) => (to === "/" ? pathname === "/" : pathname.startsWith(to));

  return (
    <header className="fixed top-0 z-50 w-full" onMouseLeave={() => setMegaOpen(false)}>
      <div className="hidden bg-[hsl(var(--brand-deep))] text-blue-50 md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-1.5 text-xs">
          <div className="flex items-center gap-5">
            {COMPANY.phones.map((p) => (
              <a key={p.raw} data-testid={`topbar-phone-${p.raw}`} href={`tel:+${p.raw}`} className="flex items-center gap-1.5 transition-colors hover:text-white">
                <Phone className="h-3 w-3" /> {p.label}
              </a>
            ))}
            <a data-testid="topbar-email" href={`mailto:${COMPANY.emails[0]}`} className="flex items-center gap-1.5 transition-colors hover:text-white">
              <Mail className="h-3 w-3" /> {COMPANY.emails[0]}
            </a>
          </div>
          <a data-testid="topbar-brochure-link" href={IMAGES.brochure} download className="flex items-center gap-1.5 font-semibold transition-colors hover:text-white">
            <Download className="h-3 w-3" /> Download Brochure
          </a>
        </div>
      </div>

      <div className="relative border-b border-border/70 bg-background/85 backdrop-blur-xl">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-3 sm:px-6">
          <Logo />
          <nav className="hidden items-center gap-1 lg:flex" data-testid="desktop-nav">
            {NAV.map((n) =>
              n.to === "/products" ? (
                <Link
                  key={n.to}
                  href={n.to}
                  data-testid={n.testid}
                  aria-haspopup="true"
                  aria-expanded={megaOpen}
                  onMouseEnter={() => setMegaOpen(true)}
                  onFocus={() => setMegaOpen(true)}
                  className={`${cls(isActive(n.to) || megaOpen)} inline-flex items-center gap-1`}
                >
                  {n.label}
                  <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ${megaOpen ? "rotate-180" : ""}`} />
                </Link>
              ) : (
                <Link key={n.to} href={n.to} data-testid={n.testid} onMouseEnter={() => setMegaOpen(false)} className={cls(isActive(n.to))}>
                  {n.label}
                </Link>
              )
            )}
            <button
              data-testid="header-enquiry-button"
              onClick={() => openEnquiry()}
              onMouseEnter={() => setMegaOpen(false)}
              className="ml-3 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:brightness-110 active:scale-95"
            >
              Get in Touch
            </button>
            <ThemeToggle className="ml-3" />
          </nav>
          <div className="flex shrink-0 items-center gap-1.5 lg:hidden">
            <ThemeToggle />
            <button
              data-testid="mobile-menu-toggle"
              className="rounded-md p-2.5 text-foreground hover:bg-muted"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {megaOpen && <ProductsMegaMenu onNavigate={() => setMegaOpen(false)} />}

        {menuOpen && (
          <nav className="max-h-[calc(100dvh-72px)] overflow-y-auto overscroll-contain md:max-h-[calc(100dvh-104px)] border-t border-border bg-background px-4 py-3 lg:hidden" data-testid="mobile-nav">
            {NAV.map((n) => (
              <div key={n.to}>
                <div className="flex items-center">
                  <Link
                    href={n.to}
                    data-testid={`mobile-${n.testid}`}
                    onClick={() => setMenuOpen(false)}
                    className={`block flex-1 rounded-md px-4 py-3 text-sm font-semibold ${isActive(n.to) ? "bg-primary/10 text-primary" : "text-foreground/80"}`}
                  >
                    {n.label}
                  </Link>
                  {n.to === "/products" && (
                    <button
                      data-testid="mobile-products-expand"
                      onClick={() => setTreeOpen((o) => !o)}
                      aria-label="Browse product categories"
                      aria-expanded={treeOpen}
                      className="ml-1 rounded-md p-3 text-foreground/70 hover:bg-muted"
                    >
                      <ChevronDown className={`h-5 w-5 transition-transform duration-200 ${treeOpen ? "rotate-180" : ""}`} />
                    </button>
                  )}
                </div>
                {n.to === "/products" && treeOpen && <MobileProductTree onNavigate={() => setMenuOpen(false)} />}
              </div>
            ))}
            <button
              data-testid="mobile-header-enquiry-button"
              onClick={() => {
                setMenuOpen(false);
                openEnquiry();
              }}
              className="mt-2 w-full rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground"
            >
              Get in Touch
            </button>
          </nav>
        )}
      </div>
    </header>
  );
}
