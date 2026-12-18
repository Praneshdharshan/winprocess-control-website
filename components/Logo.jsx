"use client";

import Link from "next/link";
import { IMAGES } from "@/data/site";

export default function Logo() {
  return (
    <Link href="/" data-testid="logo-link" className="flex min-w-0 items-center gap-2.5 sm:gap-3">
      <img src={IMAGES.logoMark} alt="Win Process Control Engineering logo" className="h-9 w-9 shrink-0 object-contain sm:h-11 sm:w-11" />
      <span className="min-w-0 leading-none">
        <span className="font-heading block text-[13px] font-bold leading-tight tracking-tight text-foreground min-[360px]:text-[15px] sm:whitespace-nowrap sm:text-lg">
          Win Process Control <span className="text-primary">Engineering</span>
        </span>
        <span className="font-tech mt-1 hidden text-[9px] uppercase tracking-[0.22em] text-muted-foreground sm:block">
          Instrumentation Valves · Fittings · Engg. Components
        </span>
      </span>
    </Link>
  );
}
