"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import Reveal from "@/components/Reveal";
import VariantCard from "@/components/VariantCard";
import DetailHero from "@/components/detail/DetailHero";
import SpecTable from "@/components/detail/SpecTable";
import QuoteBox from "@/components/detail/QuoteBox";

export default function VariantDetailView({ product, variant, siblings }) {
  const group = product.variantGroups.find((g) => g.id === variant.group);
  const enquiryName = `${product.name} – ${variant.name}`;

  return (
    <div data-testid="variant-detail-page">
      <DetailHero
        testId="variant-detail"
        back={{ href: `/products/${product.id}#range`, label: `All ${product.name}` }}
        brand={product.brand}
        label={`${product.name} · ${group.name}`}
        title={variant.name}
        overview={variant.overview}
        enquiryName={enquiryName}
        image={variant.image}
      />

      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-6 md:py-20">
        <div className="grid gap-12 lg:grid-cols-5">
          <Reveal className="lg:col-span-3">
            <p className="font-tech text-xs uppercase tracking-[0.3em] text-primary">Technical Specification</p>
            <h2 className="font-heading mt-3 text-3xl font-bold tracking-tight text-foreground">{variant.name} specifications</h2>
            <SpecTable rows={variant.specs} />

            <p className="font-tech mt-14 text-xs uppercase tracking-[0.3em] text-primary">Features</p>
            <h2 className="font-heading mt-3 text-3xl font-bold tracking-tight text-foreground">Why choose <span className="whitespace-nowrap">{product.brand}</span></h2>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2" data-testid="variant-features">
              {variant.features.map((f) => (
                <li key={f} className="flex items-start gap-3 rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground">
                  <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> {f}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-2">
            <p className="font-tech text-xs uppercase tracking-[0.3em] text-primary">Typical Applications</p>
            <h2 className="font-heading mt-3 text-3xl font-bold tracking-tight text-foreground">Where it's used</h2>
            <ul className="mt-6 space-y-3 md:mt-8" data-testid="variant-applications">
              {variant.applications.map((a) => (
                <li key={a} className="flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" /> {a}
                </li>
              ))}
            </ul>
            <QuoteBox name={enquiryName} label={`this ${variant.name.toLowerCase()}`} testId="variant-detail-bottom-enquire-button" />
          </Reveal>
        </div>
      </section>

      <section className="border-t border-border bg-muted/40 py-12 md:py-20" data-testid="variant-siblings">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-tech text-xs uppercase tracking-[0.3em] text-primary">More {group.name}</p>
              <h2 className="font-heading mt-3 text-3xl font-bold tracking-tight text-foreground">Other {product.name.toLowerCase()} you may need</h2>
            </div>
            <Link data-testid="variant-view-all-link" href={`/products/${product.id}#range`} className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
              View all {product.name.toLowerCase()} <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
          <div className="mt-8 grid md:mt-10 grid-cols-2 gap-3 sm:gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-6">
            {siblings.map((v, i) => (
              <Reveal key={v.id} delay={i * 0.08} className="min-w-0">
                <VariantCard productId={product.id} variant={v} groupName={product.variantGroups.find((g) => g.id === v.group)?.name} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
