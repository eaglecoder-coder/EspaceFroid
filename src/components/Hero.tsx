import { useEffect, useRef, useState } from "react";
import { ArrowRight, BrainCircuit, MapPin, PhoneCall, Snowflake, Thermometer } from "lucide-react";
import { links } from "../config/company";
import { images } from "../config/images";
import Reveal from "./Reveal";
import WhatsAppIcon from "./icons/WhatsAppIcon";

/** Compteur de température animé (une seule fois, à l'entrée en vue). */
function TemperatureTicker({ target, prefix = "" }: { target: number; prefix?: string }) {
  const [value, setValue] = useState(0);
  const raf = useRef<number>(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setValue(target);
      return;
    }
    const start = performance.now() + 400;
    const duration = 1300;
    const tick = (now: number) => {
      const t = Math.min(Math.max((now - start) / duration, 0), 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(target * eased);
      if (t < 1) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [target]);

  return (
    <span className="tabular-nums">
      {target < 0 && value <= 0 ? "−" : prefix}
      {Math.abs(value).toFixed(1)}°C
    </span>
  );
}

export default function Hero() {
  return (
    <section id="accueil" className="noise relative overflow-hidden bg-primary-dark pb-20 pt-28 sm:pt-32 lg:pb-28 lg:pt-40">
      {/* ---- Fond ambiant ---- */}
      <div className="grid-lines-dark absolute inset-0" aria-hidden="true" />
      <div className="absolute -left-40 top-16 h-[480px] w-[480px] rounded-full bg-frost-600/12 blur-[130px]" aria-hidden="true" />
      <div className="absolute right-[-160px] top-1/3 h-[440px] w-[440px] rounded-full bg-night-600/35 blur-[120px]" aria-hidden="true" />
      {/* Anneaux isothermes statiques */}
      <svg
        className="absolute -right-56 top-0 h-[640px] w-[640px] opacity-[0.14]"
        viewBox="0 0 640 640"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="320" cy="320" r="140" stroke="var(--color-frost-400)" strokeWidth="1" />
        <circle cx="320" cy="320" r="210" stroke="var(--color-frost-400)" strokeWidth="1" strokeDasharray="4 10" />
        <circle cx="320" cy="320" r="280" stroke="var(--color-frost-300)" strokeWidth="1" />
        <circle cx="320" cy="320" r="316" stroke="var(--color-frost-400)" strokeWidth="0.8" strokeDasharray="2 14" />
      </svg>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-16 px-5 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:px-8">
        {/* ---- Texte & CTA ---- */}
        <div>
          <Reveal>
            <p className="inline-flex items-center gap-2.5 rounded-lg border border-frost-400/25 bg-frost-400/10 px-4 py-2 font-display text-[11px] font-semibold uppercase tracking-[0.22em] text-frost-300 sm:text-xs">
              <Snowflake className="h-3.5 w-3.5" />
              Froid &amp; Climatisation
            </p>
          </Reveal>

          <Reveal delay={100}>
            <h1 className="mt-6 max-w-[700px] font-display text-[38px] font-bold leading-[1.06] text-white sm:text-[46px] lg:text-[58px] xl:text-[66px]">
              Votre spécialiste du <span className="text-frost-400">froid</span> et de la{" "}
              <span className="text-frost-400">climatisation</span> à Yamoussoukro
            </h1>
          </Reveal>

          <Reveal delay={190}>
            <p className="mt-6 max-w-[620px] text-lg leading-relaxed text-ice-200/75">
              Installation, maintenance et dépannage de vos équipements frigorifiques et systèmes de climatisation.
            </p>
          </Reveal>

          <Reveal delay={270}>
            <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <a
                href="#contact"
                className="group inline-flex items-center justify-center gap-2.5 rounded-[11px] bg-accent px-7 py-4 font-display text-base font-semibold text-primary-dark transition-all duration-300 hover:-translate-y-0.5 hover:bg-frost-400 hover:shadow-[0_14px_36px_rgb(43_212_244/0.35)]"
              >
                Demander un devis
                <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1.5" />
              </a>
              <a
                href={links.whatsapp()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-[11px] border border-white/15 bg-white/[0.04] px-7 py-4 font-display text-base font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-frost-400/60 hover:bg-frost-400/10"
              >
                <WhatsAppIcon className="h-5 w-5" />
                WhatsApp
              </a>
            </div>
            <a
              href={links.tel}
              className="group mt-5 inline-flex items-center gap-2 font-semibold text-ice-200/70 transition-colors duration-200 hover:text-white"
            >
              <PhoneCall className="h-4 w-4 text-frost-400" />
              Appeler maintenant
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>
          </Reveal>

          {/* Micro-réassurance */}
          <Reveal delay={340}>
            <p className="mt-9 inline-flex items-center gap-2.5 border-t border-white/10 pt-6 text-[15px] font-medium text-ice-200/70">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-frost-400/10 text-frost-300">
                <MapPin className="h-4 w-4" />
              </span>
              Intervention à Yamoussoukro et environs
            </p>
          </Reveal>
        </div>

        {/* ---- Composition visuelle ---- */}
        <Reveal direction="scale" delay={180} className="relative mx-auto w-full max-w-[500px] lg:max-w-none">
          <div className="relative">
            {/* Halo froid derrière l'image */}
            <div
              className="absolute -inset-8 rounded-[32px] bg-frost-500/10 blur-2xl"
              aria-hidden="true"
            />
            {/* Cadre technique décalé */}
            <div
              className="absolute -inset-2.5 translate-x-3.5 translate-y-3.5 rounded-[24px] border border-frost-400/20"
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-[20px] shadow-[0_36px_70px_rgb(4_13_26/0.55)]">
              <img
                src={images.hero}
                alt="Technicien frigoriste installant un climatiseur split à Yamoussoukro"
                width={1024}
                height={1280}
                className="h-full w-full object-cover"
              />
              {/* Traitement bleu cohérent — le sujet reste lisible */}
              <div
                className="absolute inset-0 bg-gradient-to-t from-night-950/55 via-primary-dark/10 to-primary-dark/20"
                aria-hidden="true"
              />
              {/* Chip interface — haut gauche */}
              <div className="absolute left-4 top-4 flex items-center gap-2 rounded-lg bg-primary-dark/80 px-3.5 py-2 backdrop-blur-sm">
                <BrainCircuit className="h-4 w-4 text-frost-400" />
                <span className="font-display text-xs font-semibold text-white">Expertise technique</span>
              </div>
              {/* Chip interface — haut droite */}
              <div className="absolute right-4 top-4 flex items-center gap-2 rounded-lg bg-accent/95 px-3.5 py-2 shadow-[0_10px_24px_rgb(43_212_244/0.35)]">
                <MapPin className="h-4 w-4 text-primary-dark" />
                <span className="font-display text-xs font-bold text-primary-dark">Yamoussoukro • Côte d'Ivoire</span>
              </div>
              {/* Légende technique — bas */}
              <div className="absolute bottom-4 left-4 flex items-center gap-2.5 rounded-lg bg-primary-dark/80 px-3.5 py-2.5 backdrop-blur-sm">
                <Snowflake className="h-4 w-4 text-frost-400" />
                <span className="text-[13px] font-semibold text-ice-200/90">
                  Splits • Monoblocs • Armoires • Centrales
                </span>
              </div>
            </div>

            {/* Carte températures maîtrisées */}
            <div className="absolute -bottom-10 -left-2 w-[268px] rounded-2xl border border-white/10 bg-night-800/95 p-5 shadow-[0_24px_50px_rgb(4_13_26/0.5)] backdrop-blur-sm sm:-left-8">
              <p className="font-display text-[10px] font-semibold uppercase tracking-[0.24em] text-frost-400">
                Températures maîtrisées
              </p>
              <div className="mt-4 flex items-center justify-between gap-3">
                <span className="flex items-center gap-2.5 text-sm font-medium text-ice-200/80">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-frost-400/10 text-frost-300">
                    <Snowflake className="h-4.5 w-4.5" />
                  </span>
                  Chambre froide
                </span>
                <span className="font-display text-2xl font-bold text-frost-300">
                  <TemperatureTicker target={-18} />
                </span>
              </div>
              <div className="mt-3.5 flex items-center justify-between gap-3">
                <span className="flex items-center gap-2.5 text-sm font-medium text-ice-200/80">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-frost-400/10 text-frost-300">
                    <Thermometer className="h-4.5 w-4.5" />
                  </span>
                  Climatisation
                </span>
                <span className="font-display text-2xl font-bold text-white">
                  <TemperatureTicker target={21} prefix="+" />
                </span>
              </div>
              <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10" aria-hidden="true">
                <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-frost-600 to-frost-300" />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
