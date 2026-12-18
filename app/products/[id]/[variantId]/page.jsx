import { notFound } from "next/navigation";
import { COMPANY, PRODUCTS, SITE_URL } from "@/data/site";
import VariantDetailView from "@/components/views/VariantDetailView";
import JsonLd from "@/components/JsonLd";

const FAMILIES = PRODUCTS.filter((p) => p.variants);

const find = (id, variantId) => {
  const product = FAMILIES.find((p) => p.id === id);
  const variant = product?.variants.find((v) => v.id === variantId);
  return { product, variant };
};

export function generateStaticParams() {
  return FAMILIES.flatMap((p) => p.variants.map((v) => ({ id: p.id, variantId: v.id })));
}

export async function generateMetadata({ params }) {
  const { id, variantId } = await params;
  const { product, variant } = find(id, variantId);
  if (!variant) return {};
  const url = `/products/${product.id}/${variant.id}`;
  return {
    title: `${variant.name} – ${product.name} Manufacturer`,
    description: variant.description,
    alternates: { canonical: url },
    openGraph: { type: "website", url, images: [variant.image] },
    twitter: { images: [variant.image] },
  };
}

export default async function Page({ params }) {
  const { id, variantId } = await params;
  const { product, variant } = find(id, variantId);
  if (!variant) notFound();

  // Prefer items from the same group, then fill from the rest of the range.
  const others = product.variants.filter((v) => v.id !== variant.id);
  const siblings = [...others.filter((v) => v.group === variant.group), ...others.filter((v) => v.group !== variant.group)].slice(0, 4);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${variant.name} – ${product.name}`,
    description: variant.overview,
    image: `${SITE_URL}${variant.image}`,
    brand: { "@type": "Brand", name: product.brand },
    manufacturer: { "@type": "Organization", name: COMPANY.name },
    category: `${product.category} > ${product.name}`,
    url: `${SITE_URL}/products/${product.id}/${variant.id}`,
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <VariantDetailView product={product} variant={variant} siblings={siblings} />
    </>
  );
}
