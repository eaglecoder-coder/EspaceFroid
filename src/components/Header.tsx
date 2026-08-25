import { useEffect, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { links } from "../config/company";
import WhatsAppIcon from "./icons/WhatsAppIcon";

const NAV_ITEMS = [
  { label: "Accueil", href: "#accueil" },
  { label: "Services", href: "#services" },
  { label: "À propos", href: "#apropos" },
  { label: "Expertise", href: "#expertise" },
  { label: "Réalisations", href: "#realisations" },
  { label: "Contact", href: "#contact" },
];

const SECTION_IDS = NAV_ITEMS.map((i) => i.href.slice(1));

/** Symbole maison — flux d'air / froid, dessiné en SVG. */
export function LogoMark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" fill="none">
      <rect width="64" height="64" rx="16" className="fill-night-700" />
      <g stroke="var(--color-frost-400)" strokeWidth="4" strokeLinecap="round">
        <path d="M32 12v40" />
        <path d="M14.7 22l34.6 20" />
        <path d="M49.3 22L14.7 42" />
        <path d="M32 12l-6 7M32 12l6 7M32 52l-6-7M32 52l6-7" />
      </g>
    </svg>
  );
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("accueil");

  /* Transparent sur le hero → opaque + blur + bordure au scroll (250ms) */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Scrollspy */
  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-38% 0px -55% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  /* Verrouille le scroll quand le menu mobile est ouvert */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-primary-dark/90 py-2.5 shadow-[0_8px_28px_rgb(4_13_26/0.4)] backdrop-blur-md"
          : "border-b border-transparent bg-transparent py-5"
      }`}
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-4 px-5 lg:px-8">
        {/* Logo — gauche */}
        <a href="#accueil" className="flex items-center gap-3 justify-self-start" aria-label="Espace Froid — retour à l'accueil">
          <LogoMark className={`transition-all duration-300 ${scrolled ? "h-9 w-9" : "h-11 w-11"}`} />
          <span className="font-display leading-none">
            <span className="block text-[15px] font-bold tracking-[0.14em] text-white">ESPACE FROID</span>
            <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.3em] text-frost-400">
              Yamoussoukro
            </span>
          </span>
        </a>

        {/* Navigation — centrée */}
        <nav aria-label="Navigation principale" className="hidden items-center gap-1 justify-self-center lg:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`relative rounded-lg px-3.5 py-2 text-[14px] font-semibold transition-colors duration-200 ${
                active === item.href.slice(1) ? "text-frost-400" : "text-ice-200/80 hover:text-white"
              }`}
            >
              {item.label}
              <span
                aria-hidden="true"
                className={`absolute inset-x-3.5 -bottom-0.5 h-0.5 origin-left rounded-full bg-frost-400 transition-transform duration-300 ${
                  active === item.href.slice(1) ? "scale-x-100" : "scale-x-0"
                }`}
              />
            </a>
          ))}
        </nav>

        {/* CTA — droite, dominant */}
        <div className="hidden justify-self-end lg:block">
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 rounded-[11px] bg-accent px-5 py-2.5 font-display text-sm font-semibold text-primary-dark transition-all duration-200 hover:-translate-y-0.5 hover:bg-frost-400 hover:shadow-[0_10px_26px_rgb(43_212_244/0.35)]"
          >
            Demander un devis
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </a>
        </div>

        {/* Actions mobiles */}
        <div className="flex items-center gap-2 justify-self-end lg:hidden">
          <a
            href={links.whatsapp()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Contacter Espace Froid sur WhatsApp"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-frost-300 transition-colors duration-200 hover:bg-white/10"
          >
            <WhatsAppIcon className="h-5 w-5" />
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white transition-colors duration-200 hover:bg-white/10"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Menu mobile plein écran */}
      <div
        className={`noise fixed inset-0 top-0 z-[-1] flex flex-col bg-night-950/98 px-6 pb-10 pt-24 transition-all duration-300 lg:hidden ${
          menuOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!menuOpen}
      >
        <nav aria-label="Navigation mobile" className="flex flex-col gap-1">
          {NAV_ITEMS.map((item, i) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className={`flex min-h-[56px] items-center justify-between border-b border-white/8 py-4 font-display text-2xl font-semibold text-white transition-all duration-500 ${
                menuOpen ? "translate-x-0 opacity-100" : "translate-x-6 opacity-0"
              }`}
              style={{ transitionDelay: menuOpen ? `${70 + i * 50}ms` : "0ms" }}
            >
              {item.label}
              <ArrowRight className="h-5 w-5 text-frost-400" />
            </a>
          ))}
        </nav>
        <div
          className={`mt-auto grid gap-3 transition-all duration-500 ${
            menuOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          }`}
          style={{ transitionDelay: menuOpen ? "380ms" : "0ms" }}
        >
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="flex min-h-[56px] items-center justify-center gap-2 rounded-[11px] bg-accent px-5 py-4 font-display text-base font-semibold text-primary-dark"
          >
            Demander un devis <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href={links.whatsapp()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="flex min-h-[56px] items-center justify-center gap-2 rounded-[11px] border border-frost-400/40 bg-frost-400/10 px-5 py-4 font-display text-base font-semibold text-frost-300"
          >
            <WhatsAppIcon className="h-5 w-5" /> Contacter sur WhatsApp
          </a>
        </div>
      </div>
    </header>
  );
}
