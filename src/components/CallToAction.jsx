import Reveal from "./Reveal";
import { waLink, company } from "../data/siteData";

export default function CallToAction() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:pb-24">
        <Reveal variant="zoom">
          <div className="relative overflow-hidden rounded-3xl bg-linear-to-r from-navy-950 via-navy-800 to-navy-950 bg-size-[200%_100%] px-6 py-12 text-center animate-gradient-shift sm:px-14 sm:py-16">
            <div
              className="absolute -bottom-24 -left-24 h-72 w-72 animate-spin-slow rounded-full border-24 border-gold-500/25 border-t-gold-400/60"
              aria-hidden="true"
            />
            <div
              className="absolute -right-16 -top-16 h-56 w-56 animate-float rounded-full bg-gold-500/15 blur-2xl"
              aria-hidden="true"
            />
            <p className="relative text-sm font-bold tracking-[0.25em] text-gold-300">
              {company.slogan}
            </p>
            <h2 className="relative mx-auto mt-4 max-w-3xl text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
              Tingkatkan standar pelayanan event Anda dengan sistem registrasi
              digital yang{" "}
              <span className="gold-text">modern, cepat, dan profesional.</span>
            </h2>
            <p className="relative mx-auto mt-4 max-w-xl text-sky-100/80">
              Hubungi kami untuk konsultasi dan kerja sama layanan registrasi
              event Anda.
            </p>
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shine relative mt-8 inline-block animate-pulse-ring rounded-full bg-linear-to-r from-gold-500 to-gold-400 px-8 py-4 font-bold text-navy-950 shadow-lg shadow-black/30"
            >
              {company.adminName}: {company.phone}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
