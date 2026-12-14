import type { Product, RichContent } from "./types";

/** Grid column layout, shared by the grid and its skeleton. */
export const GRID_CLASSES =
  "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3";

/**
 * The same breakpoints as GRID_CLASSES, for JS (Tailwind sm = 40rem,
 * lg = 64rem). Widest first. Keep both in sync.
 */
export const GRID_BREAKPOINTS = [
  { query: "(min-width: 64rem)", columns: 3 },
  { query: "(min-width: 40rem)", columns: 2 },
] as const;

/** Column count assumed during server rendering (desktop). */
export const DEFAULT_COLUMNS = 3;

export type GridItem =
  | { kind: "product"; product: Product; index: number }
  | { kind: "content"; block: RichContent };

/**
 * Interleaves rich content blocks with products. A block is inserted once
 * its `afterRow` row is complete, so it shows up with infinite scrolling and
 * stays hidden if filters leave too few products to fill that row.
 */
export function buildGridItems(
  products: Product[],
  blocks: RichContent[],
  columns: number,
): GridItem[] {
  const items: GridItem[] = [];

  products.forEach((product, index) => {
    items.push({ kind: "product", product, index });

    const isRowEnd = (index + 1) % columns === 0;
    if (!isRowEnd) return;

    const row = (index + 1) / columns;
    for (const block of blocks) {
      if (block.afterRow === row) items.push({ kind: "content", block });
    }
  });

  return items;
}
