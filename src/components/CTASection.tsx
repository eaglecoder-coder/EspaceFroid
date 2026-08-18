import { ArrowRight, PhoneCall } from "lucide-react";
import { links } from "../config/company";
import Reveal from "./Reveal";
import WhatsAppIcon from "./icons/WhatsAppIcon";

export default function CTASection() {
  return (
    <section id="devis" className="noise relative overflow-hidden bg-night-900 py-20 lg:py-24">
      <div className="grid-lines-dark absolute inset-0" aria-hidden="true" />
      <div
        className="absolute left-1/2 top-0 h-[380px] w-[720px] -translate-x-1/2 rounded-full bg-frost-600/14 blur-[130px]"
        aria-hidden="true"
      />
      <svg
        className="spin-slow absolute -left-40 -bottom-64 h-[520px] w-[520px] opacity-[0.12]"
        viewBox="0 0 640 640"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="320" cy="320" r="180" stroke="var(--color-frost-400)" strokeWidth="1" />
        <circle cx="320" cy="320" r="260" stroke="var(--color-frost-400)" strokeWidth="1" strokeDasharray="3 12" />
        <circle cx="320" cy="320" r="310" stroke="var(--color-frost-300)" strokeWidth="0.8" />
      </svg>

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-10 px-5 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="max-w-2xl">
          <Reveal>
            <p className="font-display text-[12px] font-semibold uppercase tracking-[0.24em] text-frost-400">
              Devis • Intervention • Conseil
            </p>
          </Reveal>
          <Reveal delay={90}>
            <h2 className="mt-4 font-display text-3xl font-bold leading-[1.08] text-white sm:text-4xl lg:text-[2.9rem]">
              Un projet de <span className="text-frost-400">climatisation</span> ou de{" "}
              <span className="text-frost-400">froid</span> ?
            </h2>
          </Reveal>
          <Reveal delay={180}>
            <p className="mt-5 text-lg leading-relaxed text-ice-200/70">
              Parlons de votre besoin et trouvons une solution adaptée à votre installation.
            </p>
          </Reveal>
        </div>

        <Reveal delay={240} direction="right">
          <div className="flex flex-col gap-3.5 sm:flex-row lg:flex-col xl:flex-row">
            <a
              href="#contact"
              className="group inline-flex items-center justify-center gap-2.5 rounded-md bg-frost-500 px-7 py-4 font-display text-base font-semibold text-night-900 transition-all duration-300 hover:-translate-y-0.5 hover:bg-frost-400 hover:shadow-[0_14px_40px_rgb(43_212_244/0.45)]"
            >
              Demander un devis
              <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1.5" />
            </a>
            <a
              href={links.whatsapp()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-md border border-frost-400/40 bg-white/[0.04] px-7 py-4 font-display text-base font-semibold text-frost-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-frost-400/70 hover:bg-frost-400/10"
            >
              <WhatsAppIcon className="h-5 w-5" />
              WhatsApp
            </a>
            <a
              href={links.tel}
              className="inline-flex items-center justify-center gap-2.5 rounded-md border border-white/15 px-7 py-4 font-display text-base font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/5"
            >
              <PhoneCall className="h-5 w-5 text-frost-400" />
              Appeler
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
