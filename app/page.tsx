import { Suspense } from "react";
import { ProductCatalog } from "@/components/ProductCatalog";
import { CatalogSkeleton } from "@/components/CatalogSkeleton";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="mb-6 text-2xl font-bold text-zinc-900 sm:text-3xl">
        All Products
      </h1>

      <Suspense fallback={<CatalogSkeleton />}>
        <ProductCatalog />
      </Suspense>
    </main>
  );
}
