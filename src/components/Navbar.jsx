import { useEffect, useState } from "react";
import Icon from "./Icon";
import { navLinks, waLink } from "../data/siteData";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header
      className={
        "sticky top-0 z-40 border-b bg-white/90 backdrop-blur-sm transition-shadow duration-300 " +
        (scrolled ? "border-navy-900/10 shadow-md" : "border-transparent")
      }
    >
      <div
        className={
          "mx-auto flex max-w-6xl items-center justify-between px-4 transition-all duration-300 sm:px-6 " +
          (scrolled ? "h-15" : "h-18")
        }
      >

        <a href="#" className="flex items-center shrink-0">
          <img
      
            src={`${import.meta.env.BASE_URL}/images/Logo-Registra.png`}
            alt="Logo Registra"
            className="h-35 w-40 object-contain"
          />
        </a>

        <nav
          className="hidden items-center gap-7 text-sm font-semibold text-navy-800 lg:flex"
          aria-label="Navigasi utama"
        >
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="relative py-1 transition-colors hover:text-gold-600 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-gold-500 after:transition-transform after:duration-300 hover:after:scale-x-100"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={waLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-shine hidden rounded-full bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-800 sm:inline-block"
          >
            Free Consultation
          </a>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Tutup menu" : "Buka menu"}
            className="grid h-11 w-11 place-items-center rounded-lg text-navy-900 transition-colors hover:bg-sky-100 lg:hidden"
          >
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </div>

      <div
        className={
          "grid transition-all duration-300 lg:hidden " +
          (open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")
        }
      >
        <nav
          id="menu-mobile"
          className="overflow-hidden bg-white px-4"
          aria-label="Menu mobile"
          aria-hidden={!open}
        >
          <ul className="flex flex-col pt-2">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={close}
                  tabIndex={open ? 0 : -1}
                  className="block border-b border-navy-900/5 py-3.5 text-base font-semibold text-navy-900"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={waLink()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={close}
            tabIndex={open ? 0 : -1}
            className="my-4 block rounded-full bg-linear-to-r from-gold-500 to-gold-400 py-3 text-center font-bold text-navy-950"
          >
            Konsultasi via WhatsApp
          </a>
        </nav>
      </div>
    </header>
  );
}
