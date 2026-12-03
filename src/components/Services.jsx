import Icon from "./Icon";
import ImageSlot from "./ImageSlot";
import Reveal from "./Reveal";
import { services } from "../data/siteData";

export default function Services() {
  return (
    <section id="layanan" className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <Reveal>
          <h2 className="max-w-2xl text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
            Layanan lengkap untuk setiap tahap acara.
          </h2>
          <p className="mt-4 max-w-2xl text-navy-800/75">
            Dari tamu mendaftar sampai laporan akhir, kami siapkan sistemnya dan
            dampingi tim Anda di lapangan.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {services.map((s, i) => (
            <Reveal
              key={s.title}
              variant={i % 2 === 0 ? "left" : "right"}
              delay={(i % 2) * 120}
              className="h-full"
            >
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-navy-900/10 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-gold-500/60 hover:shadow-xl sm:flex-row lg:flex-col xl:flex-row">
                <ImageSlot
                  src={s.image}
                  alt={s.title}
                  className="h-48 w-full shrink-0 sm:h-auto sm:min-h-64 sm:w-2/5 lg:h-48 lg:min-h-0 lg:w-full xl:h-auto xl:min-h-64 xl:w-2/5"
                />
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-navy-900 text-gold-400 transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110">
                      <Icon name={s.icon} className="h-5 w-5" />
                    </span>
                    <h3 className="text-lg font-bold text-navy-900">
                      {s.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-navy-800/75">
                    {s.text}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {s.points.map((p, n) => (
                      <li
                        key={p}
                        className="flex items-start gap-2.5 text-sm text-navy-800/90 transition-transform duration-300 group-hover:translate-x-1"
                        style={{ transitionDelay: `${n * 50}ms` }}
                      >
                        <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gold-400/25 text-gold-600">
                          <Icon name="check" className="h-3.5 w-3.5" />
                        </span>
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
