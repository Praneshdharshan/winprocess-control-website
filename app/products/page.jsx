import ProductsView from "@/components/views/ProductsView";
import JsonLd from "@/components/JsonLd";
import { COMPANY, PRODUCTS, SITE_URL } from "@/data/site";

export const metadata = {
  title: "Products – Instrumentation Valves, Tube & Pipe Fittings",
  description:
    "Manifold, ball, needle, toggle, globe, gate & non-return valves, tube & pipe fittings, high pressure fittings, air headers, syphons, thermowells and condensate pots by Win Process Control Engineering.",
  alternates: { canonical: "/products" },
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: `${COMPANY.name} – Products`,
  itemListElement: PRODUCTS.map((p, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: p.name,
    url: `${SITE_URL}/products/${p.id}`,
  })),
};

export default function Page() {
  return (
    <>
      <JsonLd data={JSON_LD} />
      <ProductsView />
    </>
  );
}
