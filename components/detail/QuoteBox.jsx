"use client";

import { useEnquiry } from "@/context/EnquiryContext";

export default function QuoteBox({ name, label = name.toLowerCase(), testId }) {
  const { openEnquiry } = useEnquiry();
  return (
    <div className="mt-8 rounded-2xl bg-[hsl(var(--brand-deep))] p-6 text-white">
      <p className="font-heading text-lg font-semibold">Need {label} in a different spec?</p>
      <p className="mt-1 text-sm text-blue-100/80">Tell us the size, material, end connection and quantity.</p>
      <button
        data-testid={testId}
        onClick={() => openEnquiry(name)}
        className="mt-4 w-full rounded-full bg-white py-3 text-sm font-semibold text-primary transition-all hover:bg-blue-50 active:scale-[0.98]"
      >
        Request a Quote
      </button>
    </div>
  );
}
