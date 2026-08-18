import { ArrowRight, PhoneCall } from "lucide-react";
import { links } from "../config/company";
import Reveal from "./Reveal";
import WhatsAppIcon from "./icons/WhatsAppIcon";

export default function CTASection() {
  return (
    <section id="devis" className="noise relative overflow-hidden bg-primary-dark py-16 sm:py-20 lg:py-24">
      <div className="grid-lines-dark absolute inset-0" aria-hidden="true" />
      <div
        className="absolute left-1/2 top-0 h-[340px] w-[680px] -translate-x-1/2 rounded-full bg-frost-600/12 blur-[130px]"
        aria-hidden="true"
      />
      {/* Graphisme abstrait — flux d'air */}
      <svg
        className="absolute right-0 top-1/2 hidden h-[420px] w-[560px] -translate-y-1/2 opacity-[0.16] lg:block"
        viewBox="0 0 560 420"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M-20 90C120 60 200 150 320 120S520 60 580 100"
          stroke="var(--color-frost-400)"
          strokeWidth="1.5"
          className="airflow"
        />
        <path
          d="M-20 170C120 140 220 230 340 200S520 140 580 180"
          stroke="var(--color-frost-300)"
          strokeWidth="1.5"
          className="airflow"
        />
        <path
          d="M-20 250C120 220 200 310 320 280S520 220 580 260"
          stroke="var(--color-frost-400)"
          strokeWidth="1.5"
          className="airflow"
        />
        <path
          d="M-20 330C120 300 220 390 340 360S520 300 580 340"
          stroke="var(--color-frost-300)"
          strokeWidth="1.5"
          className="airflow"
        />
      </svg>

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-10 px-5 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="max-w-2xl">
          <Reveal>
            <p className="font-display text-[12px] font-semibold uppercase tracking-[0.22em] text-frost-400">
              Devis • Intervention • Conseil
            </p>
          </Reveal>
          <Reveal delay={90}>
            <h2 className="mt-4 font-display text-3xl font-bold leading-[1.08] text-white sm:text-4xl lg:text-[44px]">
              Besoin d'une solution de <span className="text-frost-400">froid</span> ou de{" "}
              <span className="text-frost-400">climatisation</span> ?
            </h2>
          </Reveal>
          <Reveal delay={170}>
            <p className="mt-4 text-lg leading-relaxed text-ice-200/70">Parlons de votre projet.</p>
          </Reveal>
        </div>

        <Reveal delay={220} direction="right">
          <div className="flex flex-col items-start gap-4">
            <div className="flex flex-col gap-3.5 sm:flex-row">
              <a
                href="#contact"
                className="group inline-flex items-center justify-center gap-2.5 rounded-[11px] bg-accent px-7 py-4 font-display text-base font-semibold text-primary-dark transition-all duration-200 hover:-translate-y-0.5 hover:bg-frost-400 hover:shadow-[0_14px_36px_rgb(43_212_244/0.4)]"
              >
                Demander un devis
                <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1.5" />
              </a>
              <a
                href={links.whatsapp()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-[11px] border border-frost-400/35 bg-white/[0.04] px-7 py-4 font-display text-base font-semibold text-frost-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-frost-400/70 hover:bg-frost-400/10"
              >
                <WhatsAppIcon className="h-5 w-5" />
                WhatsApp
              </a>
            </div>
            <a
              href={links.tel}
              className="group inline-flex items-center gap-2 font-semibold text-ice-200/70 transition-colors duration-200 hover:text-white"
            >
              <PhoneCall className="h-4 w-4 text-frost-400" />
              Appeler maintenant
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
