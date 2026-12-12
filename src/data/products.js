// Retained for the legacy checkout component, which is not mounted in the catalog.
export function formatPrice(amount) {
  return `₹${Number(amount).toLocaleString("en-IN")}`;
}
