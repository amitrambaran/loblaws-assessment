"use client";

import { useColumnCount } from "@/hooks/useColumnCount";
import { buildGridItems, GRID_CLASSES } from "@/lib/grid";
import type { Product, RichContent } from "@/lib/types";
import { ProductCard } from "./ProductCard";
import { RichContentBlock } from "./rich-content/RichContentBlock";

/** Number of cards in the first desktop row; their images load eagerly. */
const ABOVE_THE_FOLD = 3;

interface ProductGridProps {
  products: Product[];
  richContent?: RichContent[];
}

export function ProductGrid({ products, richContent = [] }: ProductGridProps) {
  const columns = useColumnCount();
  const items = buildGridItems(products, richContent, columns);

  return (
    // role="list" restores list semantics that Safari drops with list-style: none.
    <ul role="list" className={GRID_CLASSES}>
      {items.map((item) =>
        item.kind === "product" ? (
          <li key={`product-${item.product.id}`}>
            <ProductCard
              product={item.product}
              eager={item.index < ABOVE_THE_FOLD}
            />
          </li>
        ) : (
          <li key={`content-${item.block.id}`} className="col-span-full">
            <RichContentBlock block={item.block} />
          </li>
        ),
      )}
    </ul>
  );
}
