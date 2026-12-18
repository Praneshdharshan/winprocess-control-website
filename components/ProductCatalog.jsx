"use client";

import { useMemo, useState } from "react";
import { Search, PackageOpen } from "lucide-react";
import { BRANDS, PRODUCTS } from "@/data/site";
import { useEnquiry } from "@/context/EnquiryContext";
import Reveal from "@/components/Reveal";
import ProductCard from "@/components/ProductCard";

const matches = (p, q) =>
  p.name.toLowerCase().includes(q) ||
  p.brand.toLowerCase().includes(q) ||
  p.description.toLowerCase().includes(q) ||
  p.specs.some(([, v]) => v.toLowerCase().includes(q)) ||
  (p.variants || []).some((v) => v.name.toLowerCase().includes(q));

const Grid = ({ items }) => (
  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
    {items.map((p, i) => (
      <Reveal key={p.id} delay={(i % 3) * 0.06} y={16}>
        <ProductCard product={p} />
      </Reveal>
    ))}
  </div>
);

/**
 * Product catalogue organised by brand range (WIN-VAL / WIN-LOK / WIN-FIT).
 * - grouped: "All" shows every range as its own section (products page)
 * - otherwise tabs show one range at a time (home page)
 */
export default function ProductCatalog({ grouped = false, search = false, initial = grouped ? "all" : "win-val" }) {
  const { openEnquiry } = useEnquiry();
  const [range, setRange] = useState(initial);
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();

  const tabs = [...(grouped ? [{ id: "all", name: "All Products", title: `${PRODUCTS.length} product lines` }] : []), ...BRANDS];
  const byBrand = (b) => PRODUCTS.filter((p) => p.brand === b.name && (!q || matches(p, q)));
  const visible = useMemo(
    () => PRODUCTS.filter((p) => (range === "all" || p.brand === BRANDS.find((b) => b.id === range)?.name) && (!q || matches(p, q))),
    [range, q]
  );

  return (
    <div data-testid="product-catalog">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap" role="tablist" data-testid="range-tabs">
          {tabs.map((t) => {
            const on = range === t.id;
            const count = t.id === "all" ? PRODUCTS.length : PRODUCTS.filter((p) => p.brand === t.name).length;
            return (
              <button
                key={t.id}
                role="tab"
                aria-selected={on}
                data-testid={`range-${t.id}`}
                onClick={() => setRange(t.id)}
                className={`rounded-xl border px-4 py-2.5 text-left transition-all ${
                  on ? "border-primary bg-primary text-primary-foreground shadow-lg shadow-primary/20" : "border-border bg-card text-foreground hover:border-primary/60"
                }`}
              >
                <span className="font-heading block text-sm font-bold tracking-wide">
                  {t.name} <span className={on ? "text-primary-foreground/70" : "text-muted-foreground"}>({count})</span>
                </span>
                <span className={`block text-xs ${on ? "text-primary-foreground/80" : "text-muted-foreground"}`}>{t.id === "all" ? "Valves, fittings & components" : t.title}</span>
              </button>
            );
          })}
        </div>
        {search && (
          <div className="relative lg:w-80">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              data-testid="product-search-input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search: needle valve, SS316, 1/2 inch..."
              aria-label="Search products"
              className="w-full rounded-full border border-input bg-card py-2.5 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
          </div>
        )}
      </div>

      <div className="mt-10">
        {!visible.length ? (
          <div data-testid="products-empty" className="rounded-2xl border border-dashed border-border p-14 text-center">
            <PackageOpen className="mx-auto h-10 w-10 text-muted-foreground" />
            <p className="mt-4 text-foreground">No standard product matches "{query}".</p>
            <button onClick={() => openEnquiry("Custom Component")} className="mt-4 text-sm font-semibold text-primary hover:underline">
              Ask us to make it to your drawing
            </button>
          </div>
        ) : range === "all" ? (
          <div className="space-y-16">
            {BRANDS.map((b) => {
              const items = byBrand(b);
              if (!items.length) return null;
              return (
                <section key={b.id} id={b.id} aria-labelledby={`${b.id}-h`} className="scroll-mt-32">
                  <div className="mb-6 flex flex-col gap-1 border-l-4 border-primary pl-4">
                    <h2 id={`${b.id}-h`} className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                      <span className="text-primary">{b.name}</span> · {b.title}
                    </h2>
                    <p className="text-sm text-muted-foreground">{b.text}</p>
                  </div>
                  <Grid items={items} />
                </section>
              );
            })}
          </div>
        ) : (
          <Grid items={visible} />
        )}
      </div>
    </div>
  );
}
