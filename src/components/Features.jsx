import Icon from "./Icon";
import Reveal from "./Reveal";
import { features } from "../data/siteData";

export default function Features() {
  return (
    <section
      id="fitur"
      className="relative overflow-hidden bg-navy-900 text-white"
    >
      <div
        className="absolute -left-32 -top-32 h-80 w-80 animate-float rounded-full bg-gold-500/10 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <Reveal>
          <h2 className="max-w-2xl text-3xl font-extrabold tracking-tight sm:text-4xl">
            Fitur dan <span className="gold-text">keunggulan</span>.
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {features.map((f, i) => (
            <Reveal
              key={f.title}
              delay={i * 110}
              variant="zoom"
              className="h-full"
            >
              <div className="group h-full rounded-2xl border border-white/10 bg-white/5 p-5 transition-all duration-300 hover:-translate-y-2 hover:border-gold-500/60 hover:bg-white/10 hover:shadow-xl hover:shadow-black/30">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-linear-to-br from-gold-400 to-gold-600 text-navy-950 transition-transform duration-500 group-hover:rotate-360 group-hover:scale-110">
                  <Icon name={f.icon} />
                </span>
                <h3 className="mt-4 font-bold leading-snug">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-sky-100/70">
                  {f.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
