"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Download, MessageCircle } from "lucide-react";
import { COMPANY, IMAGES } from "@/data/site";
import { useEnquiry } from "@/context/EnquiryContext";

// Blue hero shared by product family pages and individual fitting pages.
export default function DetailHero({ back, brand, label, title, overview, enquiryName, image, testId }) {
  const { openEnquiry } = useEnquiry();
  const wa = encodeURIComponent(`Hello Win Process Control Engineering, I'd like a quote for ${enquiryName}.`);

  return (
    <section className="hero-gradient relative overflow-hidden pt-[72px] text-white md:pt-[104px]">
      <div className="relative mx-auto grid max-w-7xl gap-8 px-5 pb-12 pt-6 sm:px-6 sm:pb-16 sm:pt-8 lg:gap-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <Link data-testid={`${testId}-back-link`} href={back.href} className="font-tech inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-blue-100 transition-colors hover:text-white">
            <ArrowLeft className="h-3.5 w-3.5" /> {back.label}
          </Link>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-6 flex flex-wrap items-center gap-3">
            <span className="font-heading rounded-full border-2 border-white/80 px-4 py-1 text-xs font-bold tracking-wide">{brand}</span>
            <span className="font-tech text-xs uppercase tracking-[0.25em] text-blue-100">{label}</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            data-testid={`${testId}-title`}
            className="font-heading mt-3 text-[2rem] font-bold leading-[1.05] tracking-tight min-[400px]:text-4xl sm:text-5xl lg:text-6xl"
          >
            {title}
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.15 }} className="mt-5 max-w-2xl text-base text-blue-50/90 md:text-lg">
            {overview}
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }} className="mt-7 grid grid-cols-2 gap-3 sm:mt-8 sm:flex sm:flex-wrap">
            <button
              data-testid={`${testId}-enquire-button`}
              onClick={() => openEnquiry(enquiryName)}
              className="flex items-center justify-center gap-2 rounded-full bg-white px-4 sm:px-7 py-3.5 text-sm font-semibold text-primary shadow-xl shadow-blue-900/20 transition-all hover:bg-blue-50 active:scale-95"
            >
              Enquire Now <ArrowRight className="h-4 w-4" />
            </button>
            <a
              data-testid={`${testId}-whatsapp-link`}
              href={`https://wa.me/${COMPANY.phones[0].raw}?text=${wa}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-full border border-white/50 px-4 sm:px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </a>
            <a data-testid={`${testId}-catalogue-button`} href={IMAGES.brochure} download className="col-span-2 flex items-center justify-center gap-2 rounded-full px-5 py-2 sm:py-3.5 text-sm font-semibold text-blue-100 transition-colors hover:text-white">
              <Download className="h-4 w-4" /> Brochure PDF
            </a>
          </motion.div>
        </div>
        <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7 }} className="lg:col-span-5">
          <div className="product-tile overflow-hidden rounded-3xl shadow-2xl">
            <img src={image} alt={`${title} – ${COMPANY.name}`} className="aspect-[4/3] w-full object-cover lg:aspect-square" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
