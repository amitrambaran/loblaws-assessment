import type { Product } from "@/lib/types";

export function makeProduct(overrides: Partial<Product> = {}): Product {
  return {
    id: 1,
    title: "Test Product",
    price: 10,
    description: "A product",
    category: "electronics",
    image: "https://fakestoreapi.com/img/test.png",
    rating: { rate: 4, count: 100 },
    ...overrides,
  };
}

/** `count` products with unique ids, cycling through `categories`. */
export function makeProducts(
  count: number,
  categories: string[] = ["electronics"],
): Product[] {
  return Array.from({ length: count }, (_, i) =>
    makeProduct({
      id: i + 1,
      title: `Product ${i + 1}`,
      category: categories[i % categories.length],
    }),
  );
}
