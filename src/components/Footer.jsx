import { company, navLinks } from "../data/siteData";

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-sky-100/70">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <a href="#" className="flex items-center shrink-0">
          <img
            src={`${import.meta.env.BASE_URL}/images/Logo-Registra-White.png`}
            alt="Logo Registra"
            className="h-20 w-auto object-contain"
          />
        </a>
          <p className="mt-4 text-sm font-semibold text-gold-300">
            {company.slogan}
          </p>
          <p className="mt-1 text-sm">{company.tagline}</p>
        </div>
        <nav aria-label="Tautan footer">
          <h3 className="font-bold text-white">Menu</h3>
          <ul className="mt-3 space-y-2 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="inline-block transition-all hover:translate-x-1 hover:text-gold-300"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="text-sm">
          <h3 className="font-bold text-white">Contact</h3>
          <p className="mt-3">
            {company.adminName}: {company.phone}
          </p>
          <p className="mt-2">
            {company.address}
            <br />
            {company.city}
          </p>
          <p className="mt-2">{company.email}</p>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-xs sm:px-6">
        © {new Date().getFullYear()} &nbsp; {company.name} &nbsp; | &nbsp; All rights reserved
      </div>
    </footer>
  );
}
