import { links } from "../config/company";
import WhatsAppIcon from "./icons/WhatsAppIcon";

/** Bouton WhatsApp flottant, visible sur tout le site (y compris mobile). */
export default function WhatsAppButton() {
  return (
    <a
      href={links.whatsapp()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contacter Espace Froid sur WhatsApp"
      className="group fixed bottom-5 right-5 z-50 flex items-center gap-0 rounded-full sm:bottom-7 sm:right-7"
    >
      {/* Libellé desktop au survol */}
      <span className="pointer-events-none mr-3 hidden translate-x-2 rounded-md bg-night-900 px-3.5 py-2 font-display text-xs font-semibold text-white opacity-0 shadow-xl transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 sm:block">
        Discuter sur WhatsApp
      </span>
      <span className="relative flex h-14 w-14 items-center justify-center">
        <span className="wa-pulse absolute inset-0 rounded-full bg-[#25D366]" aria-hidden="true" />
        <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_14px_36px_rgb(37_211_102/0.45)] transition-transform duration-300 group-hover:scale-110 group-active:scale-95">
          <WhatsAppIcon className="h-7 w-7" />
        </span>
      </span>
    </a>
  );
}
