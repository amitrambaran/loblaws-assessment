# Product Listing Page

A mock e-commerce product listing page (PLP) built with Next.js 16, React 19, TypeScript and Tailwind CSS, using data from the [Fake Store API](https://fakestoreapi.com).

## **A point I forgot to mention for further improvement would be server-side rendering, particularly for filtering. This would have huge benefits in terms of performance and is well supported within the Next.js ecosystem. Would also allow for filtered pages to be shared directly via a URL query param implementation if needed.**


**Features:**

- A responsive product grid with 1, 2 or 3 columns depending on screen width.
- A category filter made of checkboxes, which you can apply and clear without reloading the page.
- Infinite scrolling: 9 products on first load, then 6 more each time you reach the bottom.
- A configurable, full-width banner placed between product rows.
- Loading, empty and error states.

## Getting started

Requires Node.js 24 or later.

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # run the unit tests once
npm run build      # production build
```

No environment variables or credentials are needed.

## How it works

```
app/page.tsx                    Page shell: heading + <Suspense> with a skeleton fallback
└─ ProductCatalog   (server)    Fetches products + CMS content once, in parallel
   └─ ProductListing (client)   Filter state, infinite scroll, empty state
      ├─ CategoryFilter         Checkbox list in the sidebar
      └─ ProductGrid            Places products and banners in one grid
         ├─ ProductCard
         └─ RichContentBlock    Picks the component for each content type
```

### Data fetching

`lib/api.ts` fetches the whole catalogue from the server in a single request. The page heading and the skeleton are sent first, and the products follow when the request finishes.

If the request fails, `app/error.tsx` shows a message with a "Try again" button.

Everything after the fetch happens in the browser on that one list, with no further requests.

### Filtering

`ProductListing` keeps the ticked categories in React state. With nothing ticked, every product shows. With several ticked, a product shows if it's in any of them.

Changing a filter goes back to the first 9 products and cancels a load already in progress. If nothing matches, an empty state offers a "Clear filters" button.

### Infinite scrolling

`hooks/useInfiniteScroll.ts` uses an `IntersectionObserver` to watch an invisible marker below the grid. When the marker comes within 200px of the screen, the next 6 products are added from the filtered list. Because each load takes the next slice of that list, a product can't appear twice. Loading stops once every matching product is shown.

The data is already in memory, so each load would be instant. A 600ms delay (`LOAD_MORE_DELAY_MS` in `lib/constants.ts`) stands in for a paged request so the spinner is visible.

### Rich content (banners)

Content blocks are set up in `lib/cms.ts`. That file stands in for a headless CMS such as Contentful:

```ts
{
  id: "holiday-banner",
  type: "textBanner",
  afterRow: 2,          // show the banner after product row 2
  heading: "Discover more products",
  body: "Free shipping on orders over $50 this holiday season.",
}
```

`buildGridItems` (`lib/grid.ts`) places each block after its row, given the products on screen and the current number of columns. The number of columns comes from `hooks/useColumnCount.ts`. So `afterRow: 2` means after 6 products on desktop, 4 on tablet and 2 on mobile.

A block shows only once its row is complete, so it works with filtering and infinite scroll without extra code. Moving a banner only means changing `afterRow`; the grid component doesn't change.

## Extending

**Add a new rich content type**, for example a category header:

1. Add an interface to the `RichContent` union in `lib/types.ts`, for example `type: "categoryHeader"`.
2. Create its component in `components/rich-content/`.
3. Add a `case` for it in `components/rich-content/RichContentBlock.tsx`. TypeScript reports an error until every type has a case.
4. Add an entry to the array in `lib/cms.ts`.

**Connect a real CMS:** replace the body of `getRichContent()` in `lib/cms.ts` with a Contentful (or other CMS) request that maps entries to the `RichContent` type. It's already `async`, so nothing that calls it needs to change.

**Add another filter**, such as price range:

1. Add its state to `ProductListing`.
2. Apply it in the `filteredProducts` calculation there.
3. Render its controls in the sidebar next to `CategoryFilter`.

Reset `visibleCount` when it changes, the same way `updateFilters` does.

**Change page sizes or grid columns:** page sizes are in `lib/constants.ts`. The grid's CSS classes and `GRID_BREAKPOINTS` in `lib/grid.ts` must stay in sync, because the banner placement relies on them.

## Testing

Unit tests use Vitest and React Testing Library (`npm test`):

| Area | File | What it checks |
| --- | --- | --- |
| PLP data | `components/ProductCard.test.tsx` | A card shows its image, title, price, rating and button |
| PLP data | `lib/api.test.ts` | A failed API response throws an error |
| Infinite scroll | `components/ProductListing.test.tsx` | 9 products, then 15, then 20 with the end message; spinner while loading |
| Filtering | `components/ProductListing.test.tsx` | Applying a category filter and clearing it |
| Rich content | `lib/grid.test.ts` | Banner placed after the right row for 3 and 1 columns; hidden when its row is incomplete |

Async Server Components (`ProductCatalog`) can't be unit-tested with Vitest. They would need an end-to-end test, for example with Playwright.

## Known limitations and trade-offs

- **Filtering and scrolling happen in the browser.** That suits the API's 20 products. A real catalogue would need server-side paging, and each scroll would fetch the next page instead of slicing a list.
- **Simulated load delay:** the infinite-scroll spinner is driven by a fake 600ms delay rather than a real request.
- **Filters aren't in the URL.** A refresh resets them and a filtered view can't be shared. Storing them in the URL (`searchParams`) would fix both.
- **The banner can jump on small screens.** The server doesn't know the screen width and assumes 3 columns. On mobile the banner moves to its correct position once the page loads. CSS-only placement would avoid that, but screen readers would then reach the banner out of visual order.
- **A banner can end up at the end of the list.** If filters leave exactly enough products to fill its row and no more, it shows after the last product.
- **Products aren't cached:** they're fetched on every request so the loading skeleton is visible. In production, the `"use cache"` directive could cache them.
- **Prices are shown in CAD** because the API doesn't say which currency it uses.
- **Add to cart does nothing,** as specified.

## AI tools used

Built with **Claude Code** (Claude Opus 5.5) in VS Code. I set the requirements and broke them into steps: page and cards, then filters and infinite scroll, then rich content, then tests. Claude Code checked the Next.js 16 docs bundled in `node_modules/next/dist/docs`, wrote the code and ran type checks, lint and builds. It also tested behaviour in a headless browser. I reviewed each step before moving on.
