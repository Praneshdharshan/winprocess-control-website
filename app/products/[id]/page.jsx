import { notFound } from "next/navigation";
import { COMPANY, PRODUCTS, SITE_URL } from "@/data/site";
import ProductDetailView from "@/components/views/ProductDetailView";
import JsonLd from "@/components/JsonLd";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const product = PRODUCTS.find((p) => p.id === id);
  if (!product) return {};
  return {
    title: `${product.name} Manufacturer`,
    description: product.description,
    alternates: { canonical: `/products/${product.id}` },
    openGraph: {
      type: "website",
      url: `/products/${product.id}`,
      images: [product.image],
    },
    twitter: { images: [product.image] },
  };
}

export default async function Page({ params }) {
  const { id } = await params;
  const product = PRODUCTS.find((p) => p.id === id);
  if (!product) notFound();

  const related = PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.overview,
    image: `${SITE_URL}${product.image}`,
    brand: { "@type": "Brand", name: product.brand },
    manufacturer: { "@type": "Organization", name: COMPANY.name },
    category: product.category,
    url: `${SITE_URL}/products/${product.id}`,
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <ProductDetailView product={product} related={related} />
    </>
  );
}
