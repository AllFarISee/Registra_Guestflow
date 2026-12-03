import Icon from "./Icon";
import Reveal from "./Reveal";
import { company, waLink } from "../data/siteData";

const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(company.mapQuery)}&output=embed`;
const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(company.mapQuery)}`;

function Item({ icon, title, children }) {
  return (
    <div className="group flex gap-4">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-navy-900 text-gold-400 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
        <Icon name={icon} className="h-5 w-5" />
      </span>
      <div className="min-w-0">
        <h3 className="font-bold text-navy-900">{title}</h3>
        <div className="mt-0.5 wrap-break-words text-sm leading-relaxed text-navy-800/80">
          {children}
        </div>
      </div>
    </div>
  );
}

export default function Contact() {
  const tel = company.phone.replace(/[^+\d]/g, "");
  return (
    <section id="kontak" className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <Reveal>
          <h2 className="max-w-2xl text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
            Hubungi kami untuk konsultasi dan kerja sama.
          </h2>
          <p className="mt-4 max-w-2xl text-navy-800/75">
            Hubungi kami untuk konsultasi dan kerja sama layanan registrasi
            event Anda.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-8 lg:grid-cols-5">
          <div className="space-y-6 lg:col-span-2">
            {[
              <Item key="a" icon="phone" title={company.adminName}>
                <a
                  href={`tel:${tel}`}
                  className="text-lg font-bold text-navy-900 hover:text-gold-600"
                >
                  {company.phone}
                </a>
              </Item>,
              <Item key="b" icon="pin" title="Alamat">
                {company.address}
                <br />
                {company.city}
              </Item>,
              <Item key="c" icon="mail" title="Email">
                <a
                  href={`mailto:${company.email}`}
                  className="font-semibold text-navy-900 hover:text-gold-600"
                >
                  {company.email}
                </a>
              </Item>,
              <Item key="d" icon="clock" title="Jam operasional">
                {company.hours.map((h) => (
                  <span key={h} className="block">
                    {h}
                  </span>
                ))}
              </Item>,
              <Item key="e" icon="globe" title="Instagram">
                <a
                  href={company.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-navy-900 hover:text-gold-600"
                >
                  {company.instagram}
                </a>
              </Item>,
            ].map((el, i) => (
              <Reveal key={i} variant="left" delay={i * 100}>
                {el}
              </Reveal>
            ))}

            <Reveal delay={500}>
              <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                <a
                  href={waLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-shine rounded-full bg-linear-to-r from-gold-500 to-gold-400 px-6 py-3 text-center font-bold text-navy-950 shadow-lg shadow-gold-500/30"
                >
                  Chat WhatsApp
                </a>
                <a
                  href={mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-shine rounded-full border border-navy-900/25 px-6 py-3 text-center font-semibold text-navy-900 hover:bg-sky-50"
                >
                  Buka di Google Maps
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal variant="right" className="lg:col-span-3">
            <div className="h-full overflow-hidden rounded-2xl border border-navy-900/10 shadow-lg">
              <iframe
                title={`Lokasi ${company.name}`}
                src={mapSrc}
                className="h-80 w-full sm:h-96 lg:h-full lg:min-h-112"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
