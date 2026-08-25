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

const SERVICES_LINKS = [
  "Climatisation",
  "Froid industriel",
  "Chambres froides",
  "Maintenance & dépannage",
  "Équipements & composants",
];

export default function Footer() {
  return (
    <footer className="noise relative overflow-hidden bg-night-950 pt-16">
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 lg:px-8">
        <div className="grid gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_0.8fr_1.1fr] lg:gap-12">
          {/* Marque */}
          <div className="sm:col-span-2 lg:col-span-1">
            <a href="#accueil" className="inline-flex items-center gap-3" aria-label="Espace Froid — haut de page">
              <LogoMark className="h-10 w-10" />
              <span className="font-display leading-none">
                <span className="block text-[15px] font-bold tracking-[0.14em] text-white">ESPACE FROID</span>
                <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.3em] text-frost-400">
                  Yamoussoukro
                </span>
              </span>
            </a>
            <p className="mt-5 max-w-[300px] text-[15px] leading-relaxed text-ice-200/55">
              Solutions de froid et de climatisation à Yamoussoukro.
            </p>
            <p className="mt-5 inline-flex items-center gap-2.5 rounded-lg border border-white/10 bg-white/[0.04] px-3.5 py-2 font-display text-[11px] font-semibold uppercase tracking-[0.16em] text-frost-300">
              <Snowflake className="h-3.5 w-3.5" />
              Froid • Climatisation • Maintenance
            </p>
          </div>

          {/* Navigation */}
          <nav aria-label="Navigation pied de page">
            <p className="font-display text-[13px] font-semibold uppercase tracking-[0.18em] text-white">Navigation</p>
            <ul className="mt-4 space-y-2.5">
              {NAV.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="group inline-flex items-center gap-2 text-[15px] font-medium text-ice-200/55 transition-colors duration-200 hover:text-frost-300"
                  >
                    <span className="h-px w-0 bg-frost-400 transition-all duration-200 group-hover:w-3.5" aria-hidden="true" />
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <nav aria-label="Services">
            <p className="font-display text-[13px] font-semibold uppercase tracking-[0.18em] text-white">Services</p>
            <ul className="mt-4 space-y-2.5">
              {SERVICES_LINKS.map((label) => (
                <li key={label}>
                  <a
                    href="#services"
                    className="group inline-flex items-center gap-2 text-[15px] font-medium text-ice-200/55 transition-colors duration-200 hover:text-frost-300"
                  >
                    <span className="h-px w-0 bg-frost-400 transition-all duration-200 group-hover:w-3.5" aria-hidden="true" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <p className="font-display text-[13px] font-semibold uppercase tracking-[0.18em] text-white">Contact</p>
            <ul className="mt-4 space-y-3.5 text-[15px]">
              <li className="flex items-start gap-3 text-ice-200/55">
                <MapPin className="mt-0.5 h-4.5 w-4.5 shrink-0 text-frost-400" />
                <span>
                  {company.city} — {company.address}
                  <br />
                  {company.postalBox}, {company.country}
                </span>
              </li>
              <li>
                <a href={links.tel} className="flex items-center gap-3 text-ice-200/55 transition-colors duration-200 hover:text-frost-300">
                  <PhoneCall className="h-4.5 w-4.5 shrink-0 text-frost-400" />
                  {company.phone}
                </a>
              </li>
              <li>
                <a
                  href={links.whatsapp()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-ice-200/55 transition-colors duration-200 hover:text-frost-300"
                >
                  <WhatsAppIcon className="h-4.5 w-4.5 shrink-0 text-frost-400" />
                  {company.whatsapp}
                </a>
              </li>
              <li>
                <a href={links.mailto} className="flex items-center gap-3 text-ice-200/55 transition-colors duration-200 hover:text-frost-300">
                  <Mail className="h-4.5 w-4.5 shrink-0 text-frost-400" />
                  {company.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Ligne finale fine */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/8 py-6 sm:flex-row">
          <p className="text-sm text-ice-200/40">© 2026 Espace Froid — Tous droits réservés.</p>
          <p className="font-display text-[11px] font-semibold uppercase tracking-[0.22em] text-ice-200/30">
            {company.city} • {company.country}
          </p>
        </div>
      </div>
    </footer>
  );
}
