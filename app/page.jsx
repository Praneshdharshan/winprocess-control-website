import HomeView from "@/components/views/HomeView";
import JsonLd from "@/components/JsonLd";
import { COMPANY, SITE_URL } from "@/data/site";

export const metadata = {
  description:
    "Win Process Control Engineering, Chennai – manufacturer of instrumentation manifold, needle, ball, globe & gate valves, tube & pipe fittings, thermowells and air headers.",
  alternates: { canonical: "/" },
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: COMPANY.name,
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/images/brand/logo.png`,
  description: `${COMPANY.name} manufactures instrumentation valves, tube and pipe fittings and engineering components in Chennai, India.`,
  foundingDate: COMPANY.established,
  founder: { "@type": "Person", name: COMPANY.founder.name },
  telephone: COMPANY.phones[0].label,
  email: COMPANY.emails[0],
  address: {
    "@type": "PostalAddress",
    streetAddress: "No. 14/41, Kavarai Street, Athipet, Ambattur",
    addressLocality: "Chennai",
    addressRegion: "Tamil Nadu",
    postalCode: "600058",
    addressCountry: "IN",
  },
};

export default function Page() {
  return (
    <>
      <JsonLd data={JSON_LD} />
      <HomeView />
    </>
  );
}
