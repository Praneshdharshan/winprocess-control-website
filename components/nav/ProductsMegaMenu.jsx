"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CATEGORIES, PRODUCTS } from "@/data/site";

// Desktop drop-down under the "Products" nav item: one column per category + the full range of any product family.
export default function ProductsMegaMenu({ onNavigate }) {
  const categories = CATEGORIES.filter((c) => c !== "All");
  const families = PRODUCTS.filter((p) => p.variants && p.menuRange !== false); // menuRange: false = only in its category column
  // Families marked menuGroups list their groups only, below the category columns, so the menu fits a laptop screen.
  const listed = families.filter((f) => !f.menuGroups);
  const grouped = families.filter((f) => f.menuGroups);

  const card = (f, links) => (
    <div key={f.id} className="rounded-2xl border border-border bg-muted/40 p-5" data-testid={`mega-range-${f.id}`}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-tech text-[11px] uppercase tracking-[0.25em] text-primary">
            {f.brand}
          </p>
          <h4 className="font-heading mt-1 text-sm font-bold text-foreground">{f.name} range</h4>
        </div>
        <Link href={`/products/${f.id}#range`} onClick={onNavigate} data-testid={`mega-range-all-${f.id}`} className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-primary hover:underline">
          View all <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
      <ul className="mt-3 grid grid-cols-3 gap-x-5">
        {links.map((l) => (
          <li key={l.id} className="min-w-0">
            <Link
              href={l.href}
              onClick={onNavigate}
              data-testid={`mega-variant-${l.id}`}
              className="block truncate py-[3px] text-[13px] text-foreground/75 transition-colors hover:text-primary"
            >
              {l.menuName || l.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <div data-testid="products-mega-menu" className="absolute inset-x-0 top-full hidden border-b border-border bg-background shadow-2xl shadow-black/10 lg:block">
      <div className="mx-auto grid max-w-7xl grid-cols-12 gap-8 px-6 py-8">
        <div className="col-span-7 space-y-6">
          <div className="grid grid-cols-4 gap-6">
        {categories.map((cat) => {
          const items = PRODUCTS.filter((p) => p.category === cat);
          return (
            <div key={cat} className="min-w-0">
              <p className="font-tech whitespace-nowrap text-[11px] uppercase tracking-[0.12em] text-primary">{[...new Set(items.map((p) => p.brand))].join(" · ")}</p>
              <h4 className="font-heading mt-1 text-sm font-bold text-foreground">{cat}</h4>
              <ul className="mt-3 space-y-1">
                {items.map((p) => (
                  <li key={p.id}>
                    <Link
                      href={`/products/${p.id}`}
                      onClick={onNavigate}
                      data-testid={`mega-product-${p.id}`}
                      className="inline-flex items-center gap-1.5 py-1 text-sm text-foreground/80 transition-colors hover:text-primary"
                    >
                      {p.name}
                      {p.variants && !p.hideVariantCount && <span className="font-tech rounded-full bg-primary/10 px-1.5 py-px text-[10px] font-semibold text-primary">{p.variants.length}</span>}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
          </div>
          {grouped.map((f) => card(f, f.variantGroups.map((g) => ({ ...g, href: `/products/${f.id}#${g.id}` }))))}
        </div>

        <div className="col-span-5 space-y-4">
          {listed.map((f) => card(f, f.variants.map((v) => ({ ...v, href: `/products/${f.id}/${v.id}` }))))}
        </div>
      </div>
    </div>
  );
}
