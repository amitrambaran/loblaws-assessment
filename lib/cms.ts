import type { RichContent } from "./types";

/**
 * Local stand-in for a headless CMS entry (e.g. a Contentful content model).
 * Change `afterRow` to move the banner; the grid code doesn't need to change.
 */
const richContent: RichContent[] = [
  {
    id: "holiday-banner",
    type: "textBanner",
    afterRow: 3,
    heading: "Discover more products",
    body: "Free shipping on orders over $50 this holiday season.",
  },
];

/** Async so a real CMS request could replace the mock without API changes. */
export async function getRichContent(): Promise<RichContent[]> {
  return richContent;
}
