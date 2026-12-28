import Link from "next/link";
import { ArrowRight } from "lucide-react";

// Compact card for one fitting type inside a product family (e.g. Tube Fittings -> Male Connector).
export default function VariantCard({ productId, variant, groupName }) {
  const href = `/products/${productId}/${variant.id}`;
  return (
    <Link
      href={href}
      data-testid={`variant-card-${variant.id}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10"
    >
      <div className="product-tile relative aspect-square overflow-hidden">
        <img
          src={variant.image}
          alt={`${variant.name} tube fitting – Win Process Control Engineering`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-3 sm:p-4">
        {groupName && <p className="font-tech text-[10px] uppercase tracking-[0.2em] text-muted-foreground">{groupName}</p>}
        <h3 className="font-heading mt-1 text-sm font-semibold sm:text-base text-foreground transition-colors group-hover:text-primary">{variant.name}</h3>
        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted-foreground">{variant.description}</p>
        <span className="mt-auto inline-flex items-center gap-1 pt-3 text-xs font-semibold text-primary">
          View details <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}
