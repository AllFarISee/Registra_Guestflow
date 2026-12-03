import { useMemo, useState } from "react";
import Stepper from "./Stepper";
import Icon from "./Icon";
import Reveal from "./Reveal";
import AnimatedNumber from "./AnimatedNumber";
import { eventTypes, addons, addonTypeLabel, waLink } from "../data/siteData";
import { calculateEstimate } from "../utils/estimate";
import { formatRupiah, clamp } from "../utils/format";

export default function PriceEstimator() {
  const [eventId, setEventId] = useState("seminar");
  const [guests, setGuests] = useState(200);
  const [days, setDays] = useState(1);
  const [gates, setGates] = useState(1);
  const [staff, setStaff] = useState(0);
  const [kiosks, setKiosks] = useState(0);
  const [addonIds, setAddonIds] = useState([]);

  const toggleAddon = (id) =>
    setAddonIds((cur) =>
      cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id],
    );

  const est = useMemo(
    () =>
      calculateEstimate({
        eventId,
        guests,
        days,
        gates,
        staff,
        kiosks,
        addonIds,
      }),
    [eventId, guests, days, gates, staff, kiosks, addonIds],
  );

  const waText = [
    "Halo REGISTRA GUESTFLOW, saya sudah mencoba kalkulator estimasi harga:",
    `• Jenis acara: ${est.type.label}`,
    `• Jumlah tamu: ${guests}`,
    `• Durasi: ${days} hari`,
    `• Titik check-in: ${gates}`,
    `• Petugas on-site: ${staff}`,
    `• Kiosk: ${kiosks}`,
    `• Layanan tambahan: ${
      addonIds.length
        ? addons
            .filter((a) => addonIds.includes(a.id))
            .map((a) => a.label)
            .join(", ")
        : "-"
    }`,
    `• Estimasi: ${formatRupiah(est.low)} – ${formatRupiah(est.high)}`,
    "Mohon dibantu penawaran resminya.",
  ].join("\n");

  return (
    <section id="estimasi" className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <Reveal>
          <h2 className="max-w-2xl text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
            Hitung estimasi biaya acara Anda.
          </h2>
          <p className="mt-4 max-w-2xl text-navy-800/75">
            Isi detail acara, perkiraan biaya langsung muncul. Angka ini
            estimasi awal. Penawaran resmi kami kirim setelah konsultasi.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-5">
          {/* FORM */}
          <Reveal variant="left" className="lg:col-span-3">
            <div className="space-y-8 rounded-2xl border border-navy-900/10 bg-sky-50/60 p-5 sm:p-8">
              <fieldset>
                <legend className="text-sm font-semibold text-navy-900">
                  Jenis acara
                </legend>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {eventTypes.map((t) => (
                    <label
                      key={t.id}
                      className={
                        "flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] " +
                        (eventId === t.id
                          ? "border-gold-500 bg-white text-navy-900 ring-2 ring-gold-400/60"
                          : "border-navy-900/15 bg-white text-navy-800 hover:border-navy-900/40")
                      }
                    >
                      <input
                        type="radio"
                        name="event"
                        value={t.id}
                        checked={eventId === t.id}
                        onChange={() => setEventId(t.id)}
                        className="h-4 w-4 accent-gold-500"
                      />
                      {t.label}
                    </label>
                  ))}
                </div>
              </fieldset>

              <div>
                <div className="flex items-end justify-between gap-4">
                  <label
                    htmlFor="guests"
                    className="text-sm font-semibold text-navy-900"
                  >
                    Jumlah tamu
                  </label>
                  <input
                    type="number"
                    inputMode="numeric"
                    min="10"
                    max="5000"
                    value={guests}
                    onChange={(e) =>
                      setGuests(
                        clamp(parseInt(e.target.value || 10, 10), 10, 5000),
                      )
                    }
                    aria-label="Jumlah tamu (angka)"
                    className="h-11 w-28 rounded-lg border border-navy-900/20 bg-white text-center font-bold text-navy-900"
                  />
                </div>
                <input
                  id="guests"
                  type="range"
                  min="10"
                  max="2000"
                  step="10"
                  value={Math.min(guests, 2000)}
                  onChange={(e) => setGuests(parseInt(e.target.value, 10))}
                  className="mt-3 w-full"
                />
                <div className="flex justify-between text-xs text-navy-800/60">
                  <span>10</span>
                  <span>2.000+</span>
                </div>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <Stepper
                  id="days"
                  label="Durasi acara"
                  hint="Jumlah hari"
                  value={days}
                  min={1}
                  max={14}
                  onChange={setDays}
                  unit="hari"
                />
                <Stepper
                  id="gates"
                  label="Titik check-in"
                  hint="Pintu / gate scan"
                  value={gates}
                  min={1}
                  max={15}
                  onChange={setGates}
                  unit="gate"
                />
                <Stepper
                  id="staff"
                  label="Petugas on-site"
                  hint="Tim kami di lokasi"
                  value={staff}
                  min={0}
                  max={30}
                  onChange={setStaff}
                  unit="orang"
                />
                <Stepper
                  id="kiosks"
                  label="Kiosk self check-in"
                  hint="Sewa unit kiosk"
                  value={kiosks}
                  min={0}
                  max={15}
                  onChange={setKiosks}
                  unit="unit"
                />
              </div>

              <fieldset>
                <legend className="text-sm font-semibold text-navy-900">
                  Layanan tambahan
                </legend>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {addons.map((a) => {
                    const on = addonIds.includes(a.id);
                    return (
                      <label
                        key={a.id}
                        className={
                          "flex min-h-12 cursor-pointer items-start gap-3 rounded-xl border px-4 py-3 text-sm transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] " +
                          (on
                            ? "border-gold-500 bg-white ring-2 ring-gold-400/60"
                            : "border-navy-900/15 bg-white hover:border-navy-900/40")
                        }
                      >
                        <input
                          type="checkbox"
                          checked={on}
                          onChange={() => toggleAddon(a.id)}
                          className="mt-0.5 h-4 w-4 shrink-0 accent-gold-500"
                        />
                        <span>
                          <span className="block font-semibold text-navy-900">
                            {a.label}
                          </span>
                          <span className="text-xs text-navy-800/60">
                            {formatRupiah(a.price)} / {addonTypeLabel[a.type]}
                          </span>
                        </span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>
            </div>
          </Reveal>

          {/* RINGKASAN */}
          <Reveal
            as="aside"
            variant="right"
            className="lg:col-span-2"
            aria-live="polite"
          >
            <div className="rounded-2xl bg-navy-900 p-6 text-white shadow-xl ring-1 ring-gold-500/40 sm:p-8 lg:sticky lg:top-24">
              <p className="text-sm font-semibold text-gold-300">
                Estimasi biaya
              </p>
              <p className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
                <AnimatedNumber value={est.total} format={formatRupiah} />
              </p>
              <p className="mt-1 text-sm text-sky-100/70">
                Kisaran <AnimatedNumber value={est.low} format={formatRupiah} />{" "}
                – <AnimatedNumber value={est.high} format={formatRupiah} />
              </p>

              <ul className="mt-6 max-h-72 divide-y divide-white/10 overflow-y-auto pr-1 text-sm">
                {est.rows.map((r, i) => (
                  <li
                    key={r.label}
                    className="flex animate-fade-up items-start justify-between gap-4 py-2.5"
                  >
                    <span>
                      <span className="block">{r.label}</span>
                      <span className="text-xs text-sky-100/60">
                        {r.detail}
                      </span>
                    </span>
                    <span className="shrink-0 font-semibold">
                      {formatRupiah(r.amount)}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 rounded-xl bg-white/5 p-4 text-sm">
                <p className="text-sky-100/70">
                  Paket terdekat dengan kebutuhan Anda
                </p>
                <p className="mt-0.5 flex items-center gap-2 font-bold text-gold-300">
                  <Icon name="star" className="h-4 w-4" />
                  {est.suggested.name}{" "}
                  <span className="font-normal text-sky-100/70">
                    – {est.suggested.capacity}
                  </span>
                </p>
              </div>

              <a
                href={waLink(waText)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-shine mt-6 block rounded-full bg-linear-to-r from-gold-500 to-gold-400 py-3.5 text-center font-bold text-navy-950"
              >
                Kirim estimasi via WhatsApp
              </a>
              <p className="mt-3 text-xs leading-relaxed text-sky-100/60">
                Estimasi belum termasuk biaya transportasi di luar Bandung dan
                pajak. Harga final mengikuti penawaran resmi.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
