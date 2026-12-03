export const formatRupiah = (n) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(n);

export const roundTo = (n, step = 50000) => Math.round(n / step) * step;

export const clamp = (n, min, max) => Math.min(max, Math.max(min, n));
