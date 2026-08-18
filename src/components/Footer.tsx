import { Mail, MapPin, PhoneCall, Snowflake } from "lucide-react";
import { company, links } from "../config/company";
import { LogoMark } from "./Header";
import WhatsAppIcon from "./icons/WhatsAppIcon";

const NAV = [
  { label: "Accueil", href: "#accueil" },
  { label: "Services", href: "#services" },
  { label: "À propos", href: "#apropos" },
  { label: "Expertise", href: "#expertise" },
  { label: "Réalisations", href: "#realisations" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="noise relative overflow-hidden bg-night-950 pt-16">
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 lg:px-8">
        <div className="grid gap-12 pb-14 md:grid-cols-[1.2fr_0.8fr_1fr] lg:gap-16">
          {/* Marque */}
          <div>
            <a href="#accueil" className="flex items-center gap-3" aria-label="Espace Froid — haut de page">
              <LogoMark className="h-11 w-11" />
              <span className="font-display leading-none">
                <span className="block text-[15px] font-bold tracking-[0.14em] text-white">ESPACE FROID</span>
                <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.3em] text-frost-400">
                  Yamoussoukro
                </span>
              </span>
            </a>
            <p className="mt-5 max-w-sm leading-relaxed text-ice-200/60">
              Solutions de froid et de climatisation à Yamoussoukro.
            </p>
            <p className="mt-6 inline-flex items-center gap-2.5 rounded-md border border-white/10 bg-white/[0.04] px-4 py-2.5 font-display text-xs font-semibold uppercase tracking-[0.18em] text-frost-300">
              <Snowflake className="h-4 w-4" />
              Froid • Climatisation • Maintenance
            </p>
          </div>

          {/* Navigation */}
          <nav aria-label="Navigation pied de page">
            <p className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-white">Navigation</p>
            <ul className="mt-5 space-y-3">
              {NAV.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="group inline-flex items-center gap-2 text-[15px] font-medium text-ice-200/60 transition-colors hover:text-frost-300"
                  >
                    <span
                      className="h-px w-0 bg-frost-400 transition-all duration-300 group-hover:w-4"
                      aria-hidden="true"
                    />
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Coordonnées */}
          <div>
            <p className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-white">Contact</p>
            <ul className="mt-5 space-y-4 text-[15px]">
              <li className="flex items-start gap-3 text-ice-200/60">
                <MapPin className="mt-0.5 h-4.5 w-4.5 shrink-0 text-frost-400" />
                <span>
                  {company.city} — {company.address}
                  <br />
                  {company.postalBox}, {company.country}
                </span>
              </li>
              <li>
                <a href={links.tel} className="flex items-center gap-3 text-ice-200/60 transition-colors hover:text-frost-300">
                  <PhoneCall className="h-4.5 w-4.5 shrink-0 text-frost-400" />
                  {company.phone}
                </a>
              </li>
              <li>
                <a
                  href={links.whatsapp()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-ice-200/60 transition-colors hover:text-frost-300"
                >
                  <WhatsAppIcon className="h-4.5 w-4.5 shrink-0 text-frost-400" />
                  {company.whatsapp}
                </a>
              </li>
              <li>
                <a href={links.mailto} className="flex items-center gap-3 text-ice-200/60 transition-colors hover:text-frost-300">
                  <Mail className="h-4.5 w-4.5 shrink-0 text-frost-400" />
                  {company.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Barre basse */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 py-7 sm:flex-row">
          <p className="text-sm text-ice-200/45">© 2026 Espace Froid — Tous droits réservés.</p>
          <p className="font-display text-[11px] font-semibold uppercase tracking-[0.24em] text-ice-200/35">
            {company.city} • {company.country}
          </p>
        </div>
      </div>
    </footer>
  );
}
