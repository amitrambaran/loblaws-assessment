import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { LOAD_MORE_DELAY_MS } from "@/lib/constants";
import { makeProducts } from "@/test/fixtures";
import { ProductListing } from "./ProductListing";

type ObserverCallback = (entries: Partial<IntersectionObserverEntry>[]) => void;

// Keeps the most recent observer's callback so tests can "scroll" to the sentinel.
let triggerIntersect: () => void;

class MockIntersectionObserver {
  constructor(callback: ObserverCallback) {
    triggerIntersect = () => callback([{ isIntersecting: true }]);
  }
  observe() {}
  disconnect() {}
}

const products = makeProducts(20, ["electronics", "jewelery"]);
const categories = ["electronics", "jewelery"];

function renderListing() {
  render(
    <ProductListing
      products={products}
      categories={categories}
      richContent={[]}
    />,
  );
}

const cardCount = () => screen.queryAllByRole("article").length;

describe("ProductListing", () => {
  beforeEach(() => {
    vi.stubGlobal("IntersectionObserver", MockIntersectionObserver);
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it("loads 9 products, then 6 more per scroll until all are shown", () => {
    renderListing();
    expect(cardCount()).toBe(9);

    act(() => triggerIntersect());
    expect(screen.getByText("Loading more products")).toBeTruthy();

    act(() => vi.advanceTimersByTime(LOAD_MORE_DELAY_MS));
    expect(cardCount()).toBe(15);

    act(() => triggerIntersect());
    act(() => vi.advanceTimersByTime(LOAD_MORE_DELAY_MS));
    expect(cardCount()).toBe(20);
    expect(screen.getByText("You've reached the end of the list.")).toBeTruthy();
  });

  it("filters by category and clears the filter", () => {
    renderListing();

    fireEvent.click(screen.getByLabelText("jewelery"));
    expect(screen.getByText("Showing 9 of 10 products")).toBeTruthy();
    // Jewelery products have even ids in the fixture.
    expect(screen.queryByRole("heading", { name: "Product 1" })).toBeNull();
    expect(screen.getByRole("heading", { name: "Product 2" })).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "Clear all" }));
    expect(screen.getByText("Showing 9 of 20 products")).toBeTruthy();
  });
});
