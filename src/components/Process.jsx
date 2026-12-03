import Reveal from "./Reveal";
import { processSteps } from "../data/siteData";

export default function Process() {
  return (
    <section
      id="cara-kerja"
      className="relative overflow-hidden bg-navy-950 text-white"
    >
      <div
        className="absolute -bottom-32 -right-32 h-96 w-96 animate-spin-slow rounded-full border-26 border-gold-500/10 border-t-gold-500/30"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <Reveal>
          <h2 className="max-w-2xl text-3xl font-extrabold tracking-tight sm:text-4xl">
            Dari konsultasi sampai laporan, kami dampingi.
          </h2>
        </Reveal>
        <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {processSteps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 150} className="relative">
              <span className="grid h-11 w-11 animate-pulse-ring place-items-center rounded-full bg-linear-to-br from-gold-400 to-gold-600 font-extrabold text-navy-950">
                {i + 1}
              </span>
              {i < processSteps.length - 1 && (
                <span
                  className="draw-line absolute left-14 -right-4 top-5 hidden h-px bg-gold-500/50 lg:block"
                  aria-hidden="true"
                />
              )}
              <h3 className="mt-5 text-lg font-bold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-sky-100/70">
                {s.text}
              </p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
