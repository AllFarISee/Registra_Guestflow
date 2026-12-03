import Icon from "./Icon";
import Reveal from "./Reveal";
import { eventList } from "../data/siteData";

export default function UseCases() {
  const loop = [...eventList, ...eventList];
  return (
    <section id="acara" className="overflow-hidden bg-white">
      <div className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 lg:pt-24">
        <Reveal>
          <h2 className="max-w-2xl text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
            Cocok untuk berbagai jenis acara.
          </h2>
        </Reveal>
      </div>

      {/* pita bergerak */}
      <div
        className="mt-10 border-y border-navy-900/10 bg-sky-50 py-4"
        aria-hidden="true"
      >
        <div className="marquee-track flex w-max animate-marquee gap-3">
          {loop.map((e, i) => (
            <span
              key={i}
              className="flex items-center gap-2 whitespace-nowrap rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-navy-900 shadow-xs ring-1 ring-navy-900/10"
            >
              <Icon name={e.icon} className="h-4 w-4 text-gold-600" /> {e.title}
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6 lg:pb-24">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {eventList.map((e, i) => (
            <Reveal
              as="li"
              key={e.title}
              delay={(i % 4) * 100}
              variant="up"
              className="h-full"
            >
              <div className="group h-full rounded-2xl border border-navy-900/10 bg-sky-50/60 p-5 transition-all duration-300 hover:-translate-y-2 hover:border-gold-500/60 hover:bg-white hover:shadow-xl">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-navy-900 text-gold-400 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                  <Icon name={e.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-bold leading-snug text-navy-900">
                  {e.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-800/75">
                  {e.text}
                </p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
