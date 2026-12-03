import Icon from "./Icon";
import Reveal from "./Reveal";
import { packages, addons, addonTypeLabel, waLink } from "../data/siteData";
import { formatRupiah } from "../utils/format";

export default function Packages() {
  return (
    <section id="paket" className="bg-sky-50">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <Reveal>
          <h2 className="max-w-2xl text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
            Paket dan harga layanan.
          </h2>
          <p className="mt-4 max-w-2xl text-navy-800/75">
            Pilih paket yang paling dekat dengan acara Anda. Kebutuhan khusus
            bisa ditambah lewat layanan tambahan di bawah.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 pt-3 md:grid-cols-2 xl:grid-cols-4">
          {packages.map((p, i) => (
            <Reveal key={p.id} delay={i * 120} className="h-full">
              <article
                className={
                  "relative flex h-full flex-col rounded-2xl p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl " +
                  (p.popular
                    ? "bg-navy-900 text-white shadow-xl ring-2 ring-gold-500 xl:scale-[1.03]"
                    : "border border-navy-900/10 bg-white")
                }
              >
                {p.popular && (
                  <span className="absolute -top-3 left-6 inline-flex animate-pulse-ring items-center gap-1 rounded-full bg-linear-to-r from-gold-500 to-gold-400 px-3 py-1 text-xs font-bold text-navy-950">
                    <Icon name="star" className="h-3.5 w-3.5" /> Paling dipilih
                  </span>
                )}
                <h3 className="text-xl font-extrabold">{p.name}</h3>
                <p
                  className={
                    "mt-1 text-sm font-semibold " +
                    (p.popular ? "text-gold-300" : "text-gold-600")
                  }
                >
                  {p.capacity}
                </p>
                <p className="mt-4 text-3xl font-extrabold tracking-tight">
                  {p.price ? formatRupiah(p.price) : "Hubungi kami"}
                </p>
                <p
                  className={
                    "text-sm " +
                    (p.popular ? "text-sky-100/70" : "text-navy-800/60")
                  }
                >
                  {p.priceNote}
                </p>
                <p
                  className={
                    "mt-4 text-sm leading-relaxed " +
                    (p.popular ? "text-sky-100/80" : "text-navy-800/75")
                  }
                >
                  {p.desc}
                </p>

                <ul className="mt-5 flex-1 space-y-2.5">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm">
                      <Icon
                        name="check"
                        className={
                          "mt-0.5 h-4 w-4 shrink-0 " +
                          (p.popular ? "text-gold-400" : "text-gold-600")
                        }
                      />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={waLink(
                    `Halo REGISTRA GUESTFLOW, saya tertarik dengan paket ${p.name}.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={
                    "btn-shine mt-6 block rounded-full py-3 text-center text-sm font-bold " +
                    (p.popular
                      ? "bg-linear-to-r from-gold-500 to-gold-400 text-navy-950"
                      : "bg-navy-900 text-white hover:bg-navy-800")
                  }
                >
                  Pilih paket {p.name}
                </a>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14">
          <div className="rounded-2xl border border-navy-900/10 bg-white p-5 sm:p-8">
            <h3 className="text-xl font-bold text-navy-900">
              Layanan tambahan
            </h3>
            <p className="mt-1 text-sm text-navy-800/70">
              Bisa ditambahkan ke paket mana pun.
            </p>
            <ul className="mt-5 divide-y divide-navy-900/10">
              {addons.map((a) => (
                <li
                  key={a.id}
                  className="-mx-3 flex flex-col gap-1 rounded-lg px-3 py-3 transition-colors hover:bg-sky-50 sm:flex-row sm:items-center sm:justify-between"
                >
                  <span className="font-medium text-navy-900">{a.label}</span>
                  <span className="text-sm text-navy-800/80">
                    <b className="text-navy-900">{formatRupiah(a.price)}</b>{" "}
                    <span className="text-navy-800/60">
                      / {addonTypeLabel[a.type]}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
