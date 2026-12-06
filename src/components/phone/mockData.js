// Shared illustrative data for the wallet UI mockups.

// Illustrative rate used across all mockups: 1 sat ≈ ₦1.12
export const NGN_PER_SAT = 1.12;
export const formatNgn = (n) => n.toLocaleString("en-NG", { maximumFractionDigits: 0 });
export const toSats = (ngn) => Math.round(ngn / NGN_PER_SAT).toLocaleString("en-US");

// Illustrative words only. Not a valid wallet.
export const EXAMPLE_WORDS = [
  "harbor", "velvet", "orbit", "candle", "maple", "thunder",
  "piano", "glide", "pencil", "lantern", "summit", "coral",
];
