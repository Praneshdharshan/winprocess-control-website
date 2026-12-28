"use client";

import { CheckCircle2 } from "lucide-react";
import Reveal from "@/components/Reveal";
import ProductCard from "@/components/ProductCard";
import VariantCard from "@/components/VariantCard";
import DetailHero from "@/components/detail/DetailHero";
import SpecTable from "@/components/detail/SpecTable";
import QuoteBox from "@/components/detail/QuoteBox";

function VariantRange({ product }) {
  return (
    <section className="border-y border-border bg-muted/40 py-12 md:py-20" data-testid="variant-range" id="range">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <Reveal>
          <p className="font-tech text-xs uppercase tracking-[0.3em] text-primary">Complete Range</p>
          <h2 className="font-heading mt-3 text-3xl font-bold tracking-tight text-foreground">
            {product.variants.length} types of {product.name.toLowerCase()}
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-muted-foreground md:text-base">
            Every type is available in all WIN-LOK tube sizes, materials and thread forms. Open any item for its full specification.
          </p>
        </Reveal>
        {product.variantGroups.map((g) => {
          const items = product.variants.filter((v) => v.group === g.id);
          return (
            <div key={g.id} id={g.id} className="mt-9 md:mt-12 scroll-mt-28" data-testid={`variant-group-${g.id}`}>
              <Reveal>
                <h3 className="font-heading flex items-center gap-3 text-xl font-semibold text-foreground">
                  {g.name}
                  <span className="font-tech rounded-full bg-primary/10 shrink-0 px-2.5 py-0.5 text-[11px] font-semibold text-primary">{items.length}</span>
                </h3>
              </Reveal>
              <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-6">
                {items.map((v, i) => (
                  <Reveal key={v.id} delay={Math.min(i, 3) * 0.06} className="min-w-0">
                    <VariantCard productId={product.id} variant={v} />
                  </Reveal>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default function ProductDetailView({ product, related }) {
  return (
    <div data-testid="product-detail-page">
      <DetailHero
        testId="product-detail"
        back={{ href: "/products", label: "All products" }}
        brand={product.brand}
        label={product.category}
        title={product.name}
        overview={product.overview}
        enquiryName={product.name}
        image={product.image}
      />

      {product.variants && <VariantRange product={product} />}

      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-6 md:py-20">
        <div className="grid gap-12 lg:grid-cols-5">
          <Reveal className="lg:col-span-3">
            <p className="font-tech text-xs uppercase tracking-[0.3em] text-primary">Technical Specification</p>
            <h2 className="font-heading mt-3 text-3xl font-bold tracking-tight text-foreground">{product.name} specifications</h2>
            <SpecTable rows={product.specs} />
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-2">
            <p className="font-tech text-xs uppercase tracking-[0.3em] text-primary">Typical Applications</p>
            <h2 className="font-heading mt-3 text-3xl font-bold tracking-tight text-foreground">Where it's used</h2>
            <ul className="mt-6 space-y-3 md:mt-8" data-testid="product-applications">
              {product.applications.map((a) => (
                <li key={a} className="flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" /> {a}
                </li>
              ))}
            </ul>
            <QuoteBox name={product.name} testId="product-detail-bottom-enquire-button" />
          </Reveal>
        </div>
      </section>

      {related.length > 0 && (
        <section className="border-t border-border bg-muted/40 py-12 md:py-20" data-testid="related-products">
          <div className="mx-auto max-w-7xl px-5 sm:px-6">
            <Reveal>
              <p className="font-tech text-xs uppercase tracking-[0.3em] text-primary">Related</p>
              <h2 className="font-heading mt-3 text-3xl font-bold tracking-tight text-foreground">More in {product.category}</h2>
            </Reveal>
            <div className="mt-8 grid md:mt-10 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p, i) => (
                <Reveal key={p.id} delay={i * 0.1}><ProductCard product={p} /></Reveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
