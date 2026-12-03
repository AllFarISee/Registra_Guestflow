import {
  eventTypes,
  guestTiers,
  pricing,
  addons,
  packages,
} from "../data/siteData";
import { roundTo } from "./format";

// Biaya tamu bertingkat: tiap tingkat dihitung hanya untuk tamu di rentangnya.
export function guestCost(guests) {
  let prev = 0;
  let total = 0;
  for (const t of guestTiers) {
    const n = Math.max(0, Math.min(guests, t.upTo) - prev);
    total += n * t.rate;
    prev = t.upTo;
    if (guests <= t.upTo) break;
  }
  return total;
}

export function calculateEstimate(input) {
  const { eventId, guests, days, gates, staff, kiosks, addonIds } = input;
  const type = eventTypes.find((e) => e.id === eventId) || eventTypes[0];
  const rows = [];

  const base = type.base;
  const perGuest = guestCost(guests);
  const dayFactor = 1 + pricing.extraDayFactor * (days - 1);
  const core = (base + perGuest) * dayFactor;

  rows.push({
    label: `Platform & setup – ${type.label}`,
    detail: "Registrasi, tiket QR, dashboard",
    amount: base,
  });
  rows.push({
    label: `Biaya ${guests.toLocaleString("id-ID")} tamu`,
    detail: "Tarif bertingkat per tamu",
    amount: perGuest,
  });
  if (days > 1) {
    rows.push({
      label: `Tambahan durasi (${days} hari)`,
      detail: `+${Math.round(pricing.extraDayFactor * 100)}% per hari tambahan`,
      amount: core - base - perGuest,
    });
  }

  const extraGates = (gates - 1) * pricing.extraGatePerDay * days;
  if (extraGates > 0)
    rows.push({
      label: `${gates - 1} titik check-in tambahan`,
      detail: `${days} hari`,
      amount: extraGates,
    });

  const staffCost = staff * pricing.staffPerDay * days;
  if (staffCost > 0)
    rows.push({
      label: `${staff} petugas on-site`,
      detail: `${days} hari`,
      amount: staffCost,
    });

  const kioskCost = kiosks * pricing.kioskPerDay * days;
  if (kioskCost > 0)
    rows.push({
      label: `${kiosks} kiosk self check-in`,
      detail: `${days} hari`,
      amount: kioskCost,
    });

  for (const a of addons.filter((x) => addonIds.includes(x.id))) {
    const mult =
      a.type === "perGuest" ? guests : a.type === "perDay" ? days : 1;
    rows.push({
      label: a.label,
      detail:
        a.type === "flat"
          ? "sekali bayar"
          : a.type === "perGuest"
            ? `${guests} tamu`
            : `${days} hari`,
      amount: a.price * mult,
    });
  }

  const total = rows.reduce((s, r) => s + r.amount, 0);
  const low = roundTo(total * (1 - pricing.rangeSpread));
  const high = roundTo(total * (1 + pricing.rangeSpread));

  return {
    type,
    rows,
    total: roundTo(total, 10000),
    low,
    high,
    suggested: suggestPackage(guests, days, gates),
  };
}

function suggestPackage(guests, days, gates) {
  let id = "starter";
  if (guests > 1500 || days > 3) id = "enterprise";
  else if (guests > 500 || gates > 3) id = "premium";
  else if (guests > 150 || gates > 1 || days > 1) id = "professional";
  return packages.find((p) => p.id === id);
}
