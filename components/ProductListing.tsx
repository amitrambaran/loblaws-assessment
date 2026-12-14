"use client";

import { useEffect, useState } from "react";
import { useInfiniteScroll } from "@/hooks/useInfiniteScroll";
import {
  INITIAL_PAGE_SIZE,
  LOAD_MORE_DELAY_MS,
  PAGE_SIZE,
} from "@/lib/constants";
import type { Product, RichContent } from "@/lib/types";
import { CatalogLayout } from "./CatalogLayout";
import { CategoryFilter } from "./CategoryFilter";
import { ProductGrid } from "./ProductGrid";
import { Spinner } from "./Spinner";
import { StatusMessage } from "./StatusMessage";

interface ProductListingProps {
  products: Product[];
  categories: string[];
  richContent: RichContent[];
}

/**
 * Client-side filtering and infinite scrolling over a catalogue that was
 * fetched once on the server. Slicing one filtered array means products can't
 * be duplicated, and loading stops once every match is shown.
 */
export function ProductListing({
  products,
  categories,
  richContent,
}: ProductListingProps) {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [visibleCount, setVisibleCount] = useState(INITIAL_PAGE_SIZE);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  const filteredProducts =
    selectedCategories.length === 0
      ? products
      : products.filter((p) => selectedCategories.includes(p.category));
  const visibleProducts = filteredProducts.slice(0, visibleCount);
  const hasMore = visibleCount < filteredProducts.length;

  const sentinelRef = useInfiniteScroll<HTMLDivElement>(
    () => setIsLoadingMore(true),
    hasMore && !isLoadingMore,
  );

  // All products are already in memory, so a short delay stands in for a
  // paginated request and makes the loading spinner visible. Cleanup cancels
  // a pending load if the filters change mid-load.
  useEffect(() => {
    if (!isLoadingMore) return;
    const timeout = setTimeout(() => {
      setVisibleCount((count) => count + PAGE_SIZE);
      setIsLoadingMore(false);
    }, LOAD_MORE_DELAY_MS);
    return () => clearTimeout(timeout);
  }, [isLoadingMore]);

  function updateFilters(next: string[]) {
    setSelectedCategories(next);
    setVisibleCount(INITIAL_PAGE_SIZE);
    setIsLoadingMore(false);
  }

  function toggleCategory(category: string) {
    updateFilters(
      selectedCategories.includes(category)
        ? selectedCategories.filter((c) => c !== category)
        : [...selectedCategories, category],
    );
  }

  const clearFilters = () => updateFilters([]);
  const hasActiveFilters = selectedCategories.length > 0;

  const sidebar = (
    <>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-zinc-900">Filters</h2>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={clearFilters}
            className="text-sm text-zinc-600 underline hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
          >
            Clear all
          </button>
        )}
      </div>
      <CategoryFilter
        categories={categories}
        selected={selectedCategories}
        onToggle={toggleCategory}
      />
    </>
  );

  return (
    <CatalogLayout sidebar={sidebar}>
      <p aria-live="polite" className="mb-4 text-sm text-zinc-600">
        Showing {visibleProducts.length} of {filteredProducts.length} products
      </p>

      {filteredProducts.length === 0 ? (
        <StatusMessage
          title="No products match your filters"
          description="Try removing a filter to see more products."
          action={
            <button
              type="button"
              onClick={clearFilters}
              className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
            >
              Clear filters
            </button>
          }
        />
      ) : (
        <>
          <ProductGrid products={visibleProducts} richContent={richContent} />
          {isLoadingMore && <Spinner label="Loading more products" />}
          {!hasMore && (
            <p className="py-6 text-center text-sm text-zinc-500">
              You&apos;ve reached the end of the list.
            </p>
          )}
        </>
      )}

      {/* Sentinel: entering the viewport triggers the next page. */}
      <div ref={sentinelRef} aria-hidden="true" />
    </CatalogLayout>
  );
}
