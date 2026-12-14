import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { makeProduct } from "@/test/fixtures";
import { ProductCard } from "./ProductCard";

describe("ProductCard", () => {
  it("renders the image, title, price, rating and add to cart button", () => {
    const product = makeProduct({
      title: "Backpack",
      price: 109.95,
      rating: { rate: 3.9, count: 120 },
    });

    render(<ProductCard product={product} />);

    expect(screen.getByRole("img", { name: "Backpack" })).toBeTruthy();
    expect(screen.getByRole("heading", { name: "Backpack" })).toBeTruthy();
    expect(screen.getByText("$109.95")).toBeTruthy();
    expect(screen.getByText("3.9/5")).toBeTruthy();
    expect(
      screen.getByRole("button", { name: "Add to cart: Backpack" }),
    ).toBeTruthy();
  });
});
