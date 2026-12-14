import { describe, expect, it } from "vitest";
import { makeProducts } from "@/test/fixtures";
import { buildGridItems } from "./grid";
import type { RichContent } from "./types";

const banner: RichContent = {
  id: "banner",
  type: "textBanner",
  afterRow: 2,
  heading: "Promo",
};

describe("buildGridItems", () => {
  it("inserts the banner after the configured row for the current column count", () => {
    const products = makeProducts(9);

    const threeColumns = buildGridItems(products, [banner], 3);
    expect(threeColumns.findIndex((i) => i.kind === "content")).toBe(6);

    const oneColumn = buildGridItems(products, [banner], 1);
    expect(oneColumn.findIndex((i) => i.kind === "content")).toBe(2);
  });

  it("omits the banner when its row is not complete", () => {
    const items = buildGridItems(makeProducts(5), [banner], 3);

    expect(items.some((i) => i.kind === "content")).toBe(false);
  });
});
