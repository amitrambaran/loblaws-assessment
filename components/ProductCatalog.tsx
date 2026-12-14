import { getProducts } from "@/lib/api";
import { getRichContent } from "@/lib/cms";
import { ProductListing } from "./ProductListing";
import { StatusMessage } from "./StatusMessage";

/**
 * Server Component: fetches the catalogue (once) and the CMS content in
 * parallel and hands both to the client listing. Rendered inside <Suspense>,
 * so the skeleton shows while fetching, and errors bubble up to app/error.tsx.
 */
export async function ProductCatalog() {
  const [products, richContent] = await Promise.all([
    getProducts(),
    getRichContent(),
  ]);

  if (products.length === 0) {
    return (
      <StatusMessage
        title="No products available"
        description="Please check back later."
      />
    );
  }

  const categories = [...new Set(products.map((p) => p.category))].sort();

  return (
    <ProductListing
      products={products}
      categories={categories}
      richContent={richContent}
    />
  );
}
