import { useEffect, useRef, useState } from "react";
import { ArrowRight, CheckCircle2, MapPin, PhoneCall, Snowflake, Thermometer } from "lucide-react";
import { links } from "../config/company";
import { images } from "../config/images";
import Reveal from "./Reveal";
import WhatsAppIcon from "./icons/WhatsAppIcon";

/** Particules de givre décoratives (positions déterministes). */
const PARTICLES = [
  { left: "6%", size: 4, dur: 14, delay: 0, fx: "36px", fo: 0.35 },
  { left: "14%", size: 3, dur: 18, delay: 3.2, fx: "-28px", fo: 0.25 },
  { left: "24%", size: 5, dur: 12, delay: 1.4, fx: "22px", fo: 0.4 },
  { left: "33%", size: 3, dur: 20, delay: 6, fx: "40px", fo: 0.2 },
  { left: "45%", size: 4, dur: 15, delay: 2.2, fx: "-34px", fo: 0.3 },
  { left: "56%", size: 3, dur: 17, delay: 8, fx: "26px", fo: 0.22 },
  { left: "66%", size: 5, dur: 13, delay: 0.8, fx: "-20px", fo: 0.38 },
  { left: "74%", size: 3, dur: 19, delay: 4.6, fx: "30px", fo: 0.25 },
  { left: "83%", size: 4, dur: 16, delay: 2.8, fx: "-38px", fo: 0.32 },
  { left: "91%", size: 3, dur: 21, delay: 7.2, fx: "24px", fo: 0.2 },
  { left: "38%", size: 2, dur: 22, delay: 10, fx: "-18px", fo: 0.18 },
  { left: "61%", size: 2, dur: 14.5, delay: 5.4, fx: "20px", fo: 0.24 },
];

const REASSURANCE = [
  "Expertise technique",
  "Intervention à Yamoussoukro",
  "Solutions professionnelles",
  "Maintenance & dépannage",
];

/** Compteur de température animé (signature du site). */
function TemperatureTicker({ target, prefix = "" }: { target: number; prefix?: string }) {
  const [value, setValue] = useState(0);
  const raf = useRef<number>(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setValue(target);
      return;
    }
    const start = performance.now() + 500;
    const duration = 2000;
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
      {value < 0 || target < 0 ? (value <= 0 ? "−" : "") : prefix}
      {Math.abs(value).toFixed(1)}°C
    </span>
  );
}

export default function Hero() {
  return (
    <section id="accueil" className="noise relative overflow-hidden bg-night-900 pb-24 pt-32 lg:pt-44 lg:pb-32">
      {/* ---- Fond ambiant ---- */}
      <div className="grid-lines-dark absolute inset-0" aria-hidden="true" />
      <div
        className="absolute -left-40 top-10 h-[520px] w-[520px] rounded-full bg-frost-600/14 blur-[130px]"
        aria-hidden="true"
      />
      <div
        className="absolute right-[-180px] top-1/3 h-[480px] w-[480px] rounded-full bg-night-600/40 blur-[120px]"
        aria-hidden="true"
      />
      {/* Anneaux isothermes */}
      <svg
        className="spin-slow absolute -right-52 top-6 h-[640px] w-[640px] opacity-[0.16]"
        viewBox="0 0 640 640"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="320" cy="320" r="140" stroke="var(--color-frost-400)" strokeWidth="1" />
        <circle cx="320" cy="320" r="210" stroke="var(--color-frost-400)" strokeWidth="1" strokeDasharray="4 10" />
        <circle cx="320" cy="320" r="280" stroke="var(--color-frost-300)" strokeWidth="1" />
        <circle cx="320" cy="320" r="316" stroke="var(--color-frost-400)" strokeWidth="0.8" strokeDasharray="2 14" />
      </svg>
      {/* Givre qui tombe */}
      <div className="absolute inset-0" aria-hidden="true">
        {PARTICLES.map((p, i) => (
          <span
            key={i}
            className="frost-particle"
            style={
              {
                left: p.left,
                width: p.size,
                height: p.size,
                animationDuration: `${p.dur}s`,
                animationDelay: `${p.delay}s`,
                "--fx": p.fx,
                "--fo": p.fo,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-14 px-5 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:px-8">
        {/* ---- Colonne texte ---- */}
        <div>
          <Reveal>
            <p className="inline-flex items-center gap-2.5 rounded-md border border-frost-400/30 bg-frost-400/10 px-4 py-2 font-display text-[11px] font-semibold uppercase tracking-[0.24em] text-frost-300 sm:text-xs">
              <Snowflake className="h-3.5 w-3.5" />
              Froid • Climatisation • Maintenance
            </p>
          </Reveal>

          <Reveal delay={110}>
            <h1 className="mt-6 font-display text-[2.5rem] font-bold leading-[1.06] text-white sm:text-5xl lg:text-[3.6rem]">
              Votre spécialiste du <span className="text-frost-400">froid</span> et de la{" "}
              <span className="relative inline-block">
                climatisation
                <svg
                  className="absolute -bottom-1.5 left-0 w-full"
                  viewBox="0 0 220 10"
                  fill="none"
                  aria-hidden="true"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M3 7C60 2 160 2 217 6"
                    stroke="var(--color-frost-500)"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </span>{" "}
              à Yamoussoukro
            </h1>
          </Reveal>

          <Reveal delay={210}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ice-200/75">
              Installation, maintenance et dépannage de vos équipements frigorifiques et systèmes de climatisation.
              Des solutions adaptées aux particuliers et aux professionnels.
            </p>
          </Reveal>

          <Reveal delay={300}>
            <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center sm:flex-wrap">
              <a
                href="#contact"
                className="group inline-flex items-center justify-center gap-2.5 rounded-md bg-frost-500 px-7 py-4 font-display text-base font-semibold text-night-900 transition-all duration-300 hover:-translate-y-0.5 hover:bg-frost-400 hover:shadow-[0_14px_40px_rgb(43_212_244/0.4)]"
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
                Nous contacter sur WhatsApp
              </a>
              <a
                href={links.tel}
                className="group inline-flex items-center justify-center gap-2 px-2 py-2 font-semibold text-ice-200/85 transition-colors hover:text-white"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 transition-colors group-hover:border-frost-400 group-hover:text-frost-400">
                  <PhoneCall className="h-4 w-4" />
                </span>
                Appeler maintenant
              </a>
            </div>
          </Reveal>

          <Reveal delay={400}>
            <ul className="mt-11 grid grid-cols-1 gap-x-8 gap-y-3 border-t border-white/10 pt-7 min-[420px]:grid-cols-2">
              {REASSURANCE.map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-[15px] font-medium text-ice-200/85">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-frost-400" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* ---- Colonne visuelle ---- */}
        <Reveal direction="scale" delay={200} className="relative mx-auto w-full max-w-[500px] lg:max-w-none">
          <div className="relative">
            {/* Cadre technique décalé */}
            <div
              className="absolute -inset-3 translate-x-4 translate-y-4 rounded-lg border border-frost-400/25"
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-lg shadow-[0_40px_80px_rgb(4_13_26/0.6)]">
              <img
                src={images.hero}
                alt="Technicien frigoriste installant un climatiseur split à Yamoussoukro"
                width={1024}
                height={1280}
                className="kenburns h-full w-full object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-night-950/60 via-transparent to-night-900/20"
                aria-hidden="true"
              />
            </div>

            {/* Pastille zone d'intervention */}
            <div className="absolute -top-5 right-4 flex rotate-2 items-center gap-2 rounded-md bg-frost-500 px-4 py-2.5 font-display text-sm font-semibold text-night-900 shadow-[0_12px_30px_rgb(43_212_244/0.45)]">
              <MapPin className="h-4 w-4" />
              Yamoussoukro &amp; environs
            </div>

            {/* Carte températures maîtrisées */}
            <div className="absolute -bottom-9 -left-2 w-[272px] rounded-lg border border-white/10 bg-night-800/95 p-5 shadow-[0_30px_60px_rgb(4_13_26/0.55)] backdrop-blur-sm sm:-left-8">
              <p className="font-display text-[10px] font-semibold uppercase tracking-[0.26em] text-frost-400">
                Températures maîtrisées
              </p>
              <div className="mt-4 flex items-center justify-between gap-3">
                <span className="flex items-center gap-2.5 text-sm font-medium text-ice-200/80">
                  <span className="flex h-9 w-9 items-center justify-center rounded-md bg-frost-400/10 text-frost-300">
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
                  <span className="flex h-9 w-9 items-center justify-center rounded-md bg-frost-400/10 text-frost-300">
                    <Thermometer className="h-4.5 w-4.5" />
                  </span>
                  Climatisation
                </span>
                <span className="font-display text-2xl font-bold text-white">
                  <TemperatureTicker target={21} prefix="+" />
                </span>
              </div>
              <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10" aria-hidden="true">
                <div className="gauge-sweep h-full rounded-full bg-gradient-to-r from-frost-600 to-frost-300" />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
