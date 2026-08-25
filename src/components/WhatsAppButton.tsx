import { links } from "../config/company";
import WhatsAppIcon from "./icons/WhatsAppIcon";

/** Bouton WhatsApp flottant — visible partout, halo très subtil, aucun clignotement. */
export default function WhatsAppButton() {
  return (
    <a
      href={links.whatsapp()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contacter Espace Froid sur WhatsApp"
      className="group fixed bottom-5 right-5 z-50 flex items-center sm:bottom-7 sm:right-7"
    >
      {/* Libellé au survol (desktop) */}
      <span className="pointer-events-none mr-3 translate-x-2 rounded-lg bg-primary-dark px-3.5 py-2 font-display text-xs font-semibold text-white opacity-0 shadow-[0_10px_26px_rgb(4_13_26/0.35)] transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
        Besoin d'aide ?
      </span>
      <span className="wa-glow flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white transition-transform duration-300 group-hover:scale-105 group-active:scale-95">
        <WhatsAppIcon className="h-7 w-7" />
      </span>
    </a>
  );
}
