"use client";

import { Download, FileDown } from "lucide-react";
import { IMAGES } from "@/data/site";
import { useEnquiry } from "@/context/EnquiryContext";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import ProductCatalog from "@/components/ProductCatalog";

export default function ProductsView() {
  const { openEnquiry } = useEnquiry();
  return (
    <div data-testid="products-page">
      <PageHero
        testid="products-hero"
        eyebrow="Our Products"
        title={<>Instrumentation valves, fittings &amp; <span className="text-blue-200">engineering components</span></>}
        text="Browse the WIN-VAL, WIN-LOK and WIN-FIT ranges by category or search by size, material and end connection. Special components are manufactured to your drawing."
      />

      <section className="mx-auto max-w-7xl px-6 py-12">
        <ProductCatalog grouped search />

        <Reveal className="mt-16 flex flex-col gap-4 rounded-2xl border border-primary/30 bg-primary/5 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
              <FileDown className="h-5 w-5" />
            </span>
            <div>
              <p className="font-heading text-base font-semibold text-foreground">Product Brochure (PDF)</p>
              <p className="text-sm text-muted-foreground">Official Win Process Control Engineering catalogue with types, materials, sizes and pressure ratings.</p>
            </div>
          </div>
          <a
            data-testid="download-catalogue-button"
            href={IMAGES.brochure}
            download
            className="flex shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all hover:brightness-110 active:scale-95"
          >
            <Download className="h-4 w-4" /> Download Brochure
          </a>
        </Reveal>

      </section>

      <section className="border-t border-border bg-muted/40">
        <Reveal className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-16 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-tech text-xs uppercase tracking-[0.3em] text-primary">Custom Manufacturing</p>
            <h2 className="font-heading mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">Need a special size, material or end connection?</h2>
            <p className="mt-2 max-w-xl text-sm text-muted-foreground">Share your drawing and we will revert with material options and a quotation.</p>
          </div>
          <button
            data-testid="products-custom-enquiry-button"
            onClick={() => openEnquiry("Custom Component")}
            className="shrink-0 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:brightness-110 active:scale-95"
          >
            Send your drawing
          </button>
        </Reveal>
      </section>
    </div>
  );
}
