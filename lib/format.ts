const priceFormatter = new Intl.NumberFormat("en-CA", {
  style: "currency",
  currency: "CAD",
});

export function formatPrice(value: number): string {
  return priceFormatter.format(value);
}
