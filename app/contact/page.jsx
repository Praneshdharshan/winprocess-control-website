import ContactView from "@/components/views/ContactView";
import JsonLd from "@/components/JsonLd";
import { COMPANY, SITE_URL, FAQS } from "@/data/site";

export const metadata = {
  title: "Contact Us – Chennai",
  description:
    "Contact Win Process Control Engineering, Athipet, Ambattur, Chennai. Call +91 90032 20422, WhatsApp or email info@winprocess.in for instrumentation valves and fittings enquiries.",
  alternates: { canonical: "/contact" },
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      name: COMPANY.name,
      url: `${SITE_URL}/contact`,
      image: `${SITE_URL}/og-image.jpg`,
      telephone: COMPANY.phones.map((p) => p.label),
      email: COMPANY.emails[0],
      address: {
        "@type": "PostalAddress",
        streetAddress: "No. 14/41, Kavarai Street, Athipet, Ambattur",
        addressLocality: "Chennai",
        addressRegion: "Tamil Nadu",
        postalCode: "600058",
        addressCountry: "IN",
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQS.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function Page() {
  return (
    <>
      <JsonLd data={JSON_LD} />
      <ContactView />
    </>
  );
}
