import ImageSlot from "./ImageSlot";
import Icon from "./Icon";
import Reveal from "./Reveal";
import { company, aboutText, aboutPoints } from "../data/siteData";

export default function About() {
  return (
    <section id="tentang" className="bg-sky-50">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <Reveal variant="left">
            <div className="group relative">
              <div
                className="absolute -bottom-3 -right-3 h-full w-full rounded-2xl border-2 border-gold-500/50 transition-transform duration-500 group-hover:translate-x-1 group-hover:translate-y-1"
                aria-hidden="true"
              />
              <ImageSlot
                src={`${import.meta.env.BASE_URL}/images/About.png`}
                alt={`Tentang ${company.name}`}
                className="relative h-64 w-full rounded-2xl sm:h-80 lg:h-104"
              />
            </div>
          </Reveal>
          <Reveal variant="right">
            <h2 className="text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
              Tentang {company.name}.
            </h2>
            <p className="mt-4 leading-relaxed text-navy-800/80">{aboutText}</p>
            <ul className="mt-8 space-y-5">
              {aboutPoints.map((p) => (
                <li key={p.title} className="group flex gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-navy-900 text-gold-400 transition-transform duration-500 group-hover:rotate-360">
                    <Icon name={p.icon} className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-bold text-navy-900">{p.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-navy-800/75">
                      {p.text}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
