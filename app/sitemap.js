import { PRODUCTS, SITE_URL } from "@/data/site";

export default function sitemap() {
  const paths = [
    "/",
    "/about",
    "/products",
    "/contact",
    ...PRODUCTS.flatMap((p) => [`/products/${p.id}`, ...(p.variants || []).map((v) => `/products/${p.id}/${v.id}`)]),
  ];
  return paths.map((path) => ({ url: `${SITE_URL}${path}` }));
}
