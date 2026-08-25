import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

/** Schémas techniques dessinés sur mesure — esprit interface industrielle. */
function SystemDiagram({ type }: { type: string }) {
  const common = {
    viewBox: "0 0 64 64",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  switch (type) {
    case "split":
      return (
        <svg {...common} className="h-14 w-14" aria-hidden="true">
          <rect x="7" y="13" width="50" height="19" rx="4" />
          <path d="M13 26h38" />
          <path d="M15 19h8" opacity="0.55" />
          <path className="airflow" d="M14 43q4 4 8 0t8 0t8 0t8 0" />
          <path className="airflow" d="M18 51q4 4 8 0t8 0t8 0" opacity="0.55" />
        </svg>
      );
    case "monobloc":
      return (
        <svg {...common} className="h-14 w-14" aria-hidden="true">
          <rect x="13" y="9" width="38" height="46" rx="4" />
          <circle cx="32" cy="35" r="12" />
          <path d="M32 23v24M21.6 29l20.8 12M42.4 29L21.6 41" opacity="0.7" />
          <path d="M20 15h24" opacity="0.55" />
        </svg>
      );
    case "armoire":
      return (
        <svg {...common} className="h-14 w-14" aria-hidden="true">
          <rect x="20" y="5" width="24" height="52" rx="3" />
          <path d="M25 12h14M25 17h14M25 22h14" opacity="0.7" />
          <path d="M39 33v8" />
          <path d="M23 61v-4M41 61v-4" opacity="0.55" />
        </svg>
      );
    case "centrale":
      return (
        <svg {...common} className="h-14 w-14" aria-hidden="true">
          <rect x="5" y="17" width="44" height="30" rx="3" />
          <circle cx="17" cy="32" r="6" />
          <path d="M17 28v4l3 2" />
          <circle cx="35" cy="32" r="6" />
          <path d="M35 28v4l-3 2" />
          <path className="airflow" d="M49 25h10M49 39h10" />
        </svg>
      );
    case "groupe":
      return (
        <svg {...common} className="h-14 w-14" aria-hidden="true">
          <rect x="7" y="20" width="31" height="25" rx="3" />
          <circle cx="22" cy="32" r="7" />
          <path d="M22 25v14M15 32h14" opacity="0.6" />
          <path className="airflow" d="M38 27h13v-9M38 38h13v9" />
        </svg>
      );
    default:
      /* chambre froide */
      return (
        <svg {...common} className="h-14 w-14" aria-hidden="true">
          <rect x="12" y="7" width="40" height="50" rx="3" />
          <rect x="18" y="13" width="28" height="38" rx="2" />
          <path d="M41 29v6" />
          <path d="M32 24v16M25.1 28l13.8 8M38.9 28l-13.8 8" opacity="0.75" />
        </svg>
      );
  }
}

const SYSTEMS = [
  {
    type: "split",
    name: "Split",
    text: "Unités murales pour le confort des pièces de vie, bureaux et commerces.",
  },
  {
    type: "monobloc",
    name: "Monobloc",
    text: "Systèmes compacts pour les espaces nécessitant une solution tout-en-un.",
  },
  {
    type: "armoire",
    name: "Armoire de climatisation",
    text: "Armoires adaptées aux locaux techniques et espaces professionnels.",
  },
  {
    type: "centrale",
    name: "Centrale frigorifique",
    text: "Installations centralisées pour les besoins frigorifiques importants.",
  },
  {
    type: "groupe",
    name: "Groupe frigorifique",
    text: "Production de froid pour la conservation et les applications professionnelles.",
  },
  {
    type: "chambre",
    name: "Chambre froide",
    text: "Espaces de conservation en froid positif ou négatif selon les activités.",
  },
];

export default function Expertise() {
  return (
    <section id="expertise" className="noise relative overflow-hidden bg-primary-dark py-16 sm:py-20 lg:py-[120px]">
      <div className="grid-lines-dark absolute inset-0" aria-hidden="true" />
      <div className="absolute -right-32 -top-24 h-[420px] w-[420px] rounded-full bg-frost-600/10 blur-[120px]" aria-hidden="true" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 lg:px-8">
        <SectionHeading
          dark
          eyebrow="02 — Expertise"
          title="Une expertise au service de vos installations"
          subtitle="Espace Froid intervient sur différents types de systèmes frigorifiques et de climatisation — de l'installation à la maintenance."
        />

        {/* Grille numérotée 01–06 */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SYSTEMS.map((system, i) => (
            <Reveal key={system.name} delay={(i % 3) * 90}>
              <article className="group relative h-full rounded-2xl border border-white/10 bg-white/[0.035] p-7 transition-all duration-200 hover:-translate-y-1 hover:border-frost-400/40 hover:bg-white/[0.06]">
                <div className="flex items-start justify-between">
                  <span className="text-frost-400/90 transition-colors duration-200 group-hover:text-frost-300">
                    <SystemDiagram type={system.type} />
                  </span>
                  {/* Numéro accentué au survol */}
                  <span
                    className="font-display text-3xl font-bold text-white/15 transition-colors duration-200 group-hover:text-frost-400"
                    aria-hidden="true"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold text-white">{system.name}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ice-200/60">{system.text}</p>
                <span
                  className="mt-5 block h-px w-10 bg-frost-500/30 transition-all duration-500 group-hover:w-full group-hover:bg-frost-400/50"
                  aria-hidden="true"
                />
              </article>
            </Reveal>
          ))}
        </div>

        {/* Bandeau cycle de vie */}
        <Reveal delay={140}>
          <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-[20px] border border-white/10 bg-night-800/70 p-7 sm:flex-row sm:items-center sm:p-8">
            <p className="max-w-2xl leading-relaxed text-ice-200/80">
              <strong className="font-display font-semibold text-white">
                Installation • Mise en service • Entretien • Dépannage
              </strong>
              <span className="mt-1 block text-[15px] text-ice-200/55">
                Espace Froid couvre l'ensemble du cycle de vie de vos équipements frigorifiques et de climatisation.
              </span>
            </p>
            <a
              href="#contact"
              className="group inline-flex shrink-0 items-center gap-2.5 rounded-[11px] bg-accent px-6 py-3.5 font-display text-sm font-semibold text-primary-dark transition-all duration-200 hover:-translate-y-0.5 hover:bg-frost-400 hover:shadow-[0_12px_30px_rgb(43_212_244/0.35)]"
            >
              Demander une intervention
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1.5" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
