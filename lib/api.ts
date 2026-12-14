import type { Product } from "./types";

const PRODUCTS_URL = "https://fakestoreapi.com/products";

/**
 * Fetches the full product catalogue in a single request.
 * Filtering and pagination happen in memory on the client, so this is the
 * only network call the page makes.
 */
export async function getProducts(): Promise<Product[]> {
  const res = await fetch(PRODUCTS_URL);

  if (!res.ok) {
    throw new Error(`Failed to fetch products (${res.status})`);
  }

  return res.json();
}
