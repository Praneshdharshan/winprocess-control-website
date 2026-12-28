"use client";

import Link from "next/link";
import { CATEGORIES, PRODUCTS } from "@/data/site";

// Category -> product list shown under "Products" in the mobile menu.
export default function MobileProductTree({ onNavigate }) {
  return (
    <div className="mb-2 ml-4 border-l-2 border-primary/20 pl-4" data-testid="mobile-product-tree">
      {CATEGORIES.filter((c) => c !== "All").map((cat) => (
        <div key={cat} className="py-2">
          <p className="font-tech text-[10px] uppercase tracking-[0.22em] text-primary">{cat}</p>
          <ul className="mt-1">
            {PRODUCTS.filter((p) => p.category === cat).map((p) => (
              <li key={p.id}>
                <Link
                  href={`/products/${p.id}`}
                  onClick={onNavigate}
                  data-testid={`mobile-product-${p.id}`}
                  className="flex items-center gap-2 py-2.5 text-sm text-foreground/80"
                >
                  {p.name}
                  {p.variants && !p.hideVariantCount && <span className="font-tech rounded-full bg-primary/10 px-1.5 py-px text-[10px] font-semibold text-primary">{p.variants.length} types</span>}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
