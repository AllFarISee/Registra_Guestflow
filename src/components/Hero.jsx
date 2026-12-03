import CheckInDemo from "./CheckInDemo";
import { waLink, hero, company } from "../data/siteData";

const delay = (ms) => ({ animationDelay: `${ms}ms` });

export default function Hero() {
  return (
    <section
      id="beranda"
      className="relative overflow-hidden bg-linear-to-b from-sky-50 to-white"
    >
      {/* dekorasi bergerak */}
      <div
        className="absolute -right-40 -top-40 h-136 w-136 animate-spin-slow rounded-full border-28 border-gold-400/20 border-t-gold-500/50"
        aria-hidden="true"
      />
      <div
        className="absolute -left-24 top-1/2 h-72 w-72 animate-float rounded-full bg-navy-700/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 right-1/3 h-56 w-56 animate-float-delay rounded-full bg-gold-400/20 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:py-24">
        <div>
          <span
            className="inline-flex animate-fade-up items-center gap-2 rounded-full bg-navy-900 px-4 py-1.5 text-xs font-semibold tracking-wider text-white sm:text-sm"
            style={delay(50)}
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-gold-400" />{" "}
            {company.slogan}
          </span>
          <h1
            className="mt-6 animate-fade-up text-[2rem] font-extrabold leading-[1.1] tracking-tight text-navy-900 sm:text-5xl lg:text-[3.4rem]"
            style={delay(150)}
          >
            Solusi Digital{" "}
            <span className="gold-text">Registrasi & Manajemen Tamu</span> Event
            Modern
          </h1>
          <p
            className="mt-5 max-w-xl animate-fade-up text-base leading-relaxed text-navy-800/80 sm:text-lg"
            style={delay(300)}
          >
            {hero.subtitle}
          </p>
          <div
            className="mt-8 flex animate-fade-up flex-col gap-3 sm:flex-row"
            style={delay(450)}
          >
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shine animate-pulse-ring rounded-full bg-linear-to-r from-gold-500 to-gold-400 px-7 py-3.5 text-center font-bold text-navy-950 shadow-lg shadow-gold-500/30"
            >
              Konsultasi via WhatsApp
            </a>
            <a
              href="#estimasi"
              className="btn-shine rounded-full border border-navy-900/25 px-7 py-3.5 text-center font-semibold text-navy-900 hover:bg-white"
            >
              Hitung estimasi harga
            </a>
          </div>
          <p
            className="mt-6 animate-fade-up text-sm font-semibold text-navy-800/70"
            style={delay(600)}
          >
            {company.tagline}
          </p>
        </div>
        <div className="animate-fade-right" style={delay(300)}>
          <CheckInDemo />
        </div>
      </div>
    </section>
  );
}
