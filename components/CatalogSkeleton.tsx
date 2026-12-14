import { INITIAL_PAGE_SIZE } from "@/lib/constants";
import { CatalogLayout } from "./CatalogLayout";
import { GRID_CLASSES } from "@/lib/grid";

function ProductCardSkeleton() {
  return (
    <div className="flex h-full flex-col rounded-lg border border-zinc-200 bg-white p-4 shadow-sm motion-safe:animate-pulse">
      <div className="mb-4 aspect-square w-full rounded bg-zinc-200" />
      <div className="h-4 w-full rounded bg-zinc-200" />
      <div className="mt-2 h-4 w-2/3 rounded bg-zinc-200" />
      <div className="mt-3 h-6 w-1/3 rounded bg-zinc-200" />
      <div className="mt-2 h-4 w-1/2 rounded bg-zinc-200" />
      <div className="mt-4 h-9 w-full rounded-md bg-zinc-200" />
    </div>
  );
}

function FilterSkeleton() {
  return (
    <div className="space-y-3 motion-safe:animate-pulse">
      <div className="mb-4 h-6 w-20 rounded bg-zinc-200" />
      {Array.from({ length: 4 }, (_, i) => (
        <div key={i} className="h-4 w-3/4 rounded bg-zinc-200" />
      ))}
    </div>
  );
}

/** Placeholder for the whole catalogue (filters + grid) during the initial fetch. */
export function CatalogSkeleton() {
  return (
    <div role="status">
      <span className="sr-only">Loading products…</span>
      <div aria-hidden="true">
        <CatalogLayout sidebar={<FilterSkeleton />}>
          <div className="mb-4 h-5 w-40 rounded bg-zinc-200" />
          <div className={GRID_CLASSES}>
            {Array.from({ length: INITIAL_PAGE_SIZE }, (_, i) => (
              <ProductCardSkeleton key={i} />
            ))}
          </div>
        </CatalogLayout>
      </div>
    </div>
  );
}
