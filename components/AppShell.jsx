"use client";

import { Toaster } from "sonner";
import { ThemeProvider } from "@/context/ThemeContext";
import { EnquiryProvider, useEnquiry } from "@/context/EnquiryContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import EnquiryModal from "@/components/EnquiryModal";
import WhatsAppFloat from "@/components/WhatsAppFloat";

function Chrome({ children }) {
  const { enquiry, closeEnquiry } = useEnquiry();
  return (
    <div className="App">
      <Header />
      <main>{children}</main>
      <Footer />
      <EnquiryModal open={enquiry.open} product={enquiry.product} onClose={closeEnquiry} />
      <WhatsAppFloat />
      <Toaster position="top-center" richColors />
    </div>
  );
}

export default function AppShell({ children }) {
  return (
    <ThemeProvider>
      <EnquiryProvider>
        <Chrome>{children}</Chrome>
      </EnquiryProvider>
    </ThemeProvider>
  );
}
