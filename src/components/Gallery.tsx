import { useState } from "react";
import { CameraOff } from "lucide-react";
import { PROJECTS, type ProjectCategory } from "../config/images";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const FILTERS: Array<ProjectCategory | "Toutes"> = [
  "Toutes",
  "Climatisation",
  "Froid",
  "Chambres froides",
  "Maintenance",
];

export default function Gallery() {
  const [filter, setFilter] = useState<ProjectCategory | "Toutes">("Toutes");
  const visible = filter === "Toutes" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="realisations" className="relative bg-ice-50 py-24 lg:py-28">
      <div className="grid-lines absolute inset-0 opacity-50" aria-hidden="true" />
      <div className="relative mx-auto w-full max-w-7xl px-5 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="06 — Réalisations"
            title="Nos interventions"
            subtitle="Un aperçu des types d'interventions réalisées par Espace Froid à Yamoussoukro et dans ses environs."
          />
          <Reveal delay={200} className="lg:pb-1">
            <p className="flex items-center gap-2.5 rounded-md border border-ice-200 bg-white px-4 py-3 text-sm font-medium text-steel-500">
              <CameraOff className="h-4 w-4 shrink-0 text-frost-700" />
              Photos d'illustration — les photos officielles de nos chantiers arrivent prochainement.
            </p>
          </Reveal>
        </div>

        {/* Filtres par catégorie */}
        <Reveal delay={120}>
          <div className="mt-10 flex flex-wrap gap-2.5" role="group" aria-label="Filtrer les interventions par catégorie">
            {FILTERS.map((f) => {
              const count = f === "Toutes" ? PROJECTS.length : PROJECTS.filter((p) => p.category === f).length;
              const isActive = filter === f;
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  aria-pressed={isActive}
                  className={`inline-flex items-center gap-2 rounded-md border px-4 py-2.5 font-display text-sm font-semibold transition-all duration-300 ${
                    isActive
                      ? "border-night-900 bg-night-900 text-white shadow-[0_10px_26px_rgb(7_26_48/0.3)]"
                      : "border-ice-200 bg-white text-steel-600 hover:-translate-y-0.5 hover:border-frost-500/60 hover:text-night-900"
                  }`}
                >
                  {f}
                  <span
                    className={`rounded-sm px-1.5 py-0.5 text-[11px] font-bold tabular-nums ${
                      isActive ? "bg-frost-500 text-night-900" : "bg-ice-100 text-steel-500"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Grille des interventions */}
        <div key={filter} className="mt-10 grid gap-6 sm:grid-cols-2">
          {visible.map((project, i) => (
            <Reveal key={project.placeholderId} delay={i * 100} direction="scale">
              <div className="group relative overflow-hidden rounded-lg border border-ice-200 bg-night-900 shadow-[0_18px_44px_rgb(10_36_64/0.12)] transition-shadow duration-300 hover:shadow-[0_28px_64px_rgb(10_36_64/0.22)]">
                <img
                  src={project.src}
                  alt={project.alt}
                  width={1200}
                  height={900}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover opacity-95 transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-night-950/85 via-night-950/10 to-transparent"
                  aria-hidden="true"
                />
                {/* Badge placeholder honnête */}
                <span className="absolute right-4 top-4 rounded-sm border border-white/25 bg-night-950/70 px-2.5 py-1 font-display text-[10px] font-semibold uppercase tracking-[0.16em] text-ice-200/90 backdrop-blur-sm">
                  Illustration
                </span>
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
                  <div>
                    <p className="font-display text-[11px] font-semibold uppercase tracking-[0.22em] text-frost-300">
                      {project.category}
                    </p>
                    <p className="mt-1.5 font-display text-xl font-semibold text-white">{project.title}</p>
                  </div>
                  <span
                    className="mb-1 h-10 w-10 shrink-0 rounded-md border border-white/25 opacity-0 transition-all duration-300 group-hover:opacity-100"
                    aria-hidden="true"
                  >
                    <span className="flex h-full w-full items-center justify-center text-frost-300">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
                        <path d="M7 17L17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
