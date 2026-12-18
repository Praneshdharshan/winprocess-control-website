import AboutView from "@/components/views/AboutView";
import JsonLd from "@/components/JsonLd";
import { COMPANY, SITE_URL } from "@/data/site";

export const metadata = {
  title: "About Us",
  description:
    "Established in 2018 by Mr. G. Manikandan, Win Process Control Engineering designs and manufactures high quality instrumentation valves and fittings in Chennai, India.",
  alternates: { canonical: "/about" },
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: `About ${COMPANY.name}`,
  url: `${SITE_URL}/about`,
};

export default function Page() {
  return (
    <>
      <JsonLd data={JSON_LD} />
      <AboutView />
    </>
  );
}
