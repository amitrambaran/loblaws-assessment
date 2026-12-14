import { afterEach, describe, expect, it, vi } from "vitest";
import { getProducts } from "./api";

describe("getProducts", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("throws when the API responds with an error status", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({ ok: false, status: 500 }),
    );

    await expect(getProducts()).rejects.toThrow(
      "Failed to fetch products (500)",
    );
  });
});
