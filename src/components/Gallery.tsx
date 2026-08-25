import { useState } from "react";
import { ArrowUpRight, CameraOff } from "lucide-react";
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

/** Galerie éditoriale type magazine : grande image 2×2, images secondaires 1×1. */
export default function Gallery() {
  const [filter, setFilter] = useState<ProjectCategory | "Toutes">("Toutes");
  const visible = filter === "Toutes" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="realisations" className="relative bg-background py-16 sm:py-20 lg:py-[120px]">
      <div className="grid-lines absolute inset-0 opacity-40" aria-hidden="true" />
      <div className="relative mx-auto w-full max-w-7xl px-5 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="05 — Réalisations"
            title="Nos interventions"
            subtitle="Un aperçu des types d'interventions réalisées par Espace Froid à Yamoussoukro et dans ses environs."
          />
          <Reveal delay={180} className="lg:pb-1">
            <p className="flex items-center gap-2.5 rounded-lg border border-ice-200 bg-surface px-4 py-3 text-sm font-medium text-steel-500">
              <CameraOff className="h-4 w-4 shrink-0 text-frost-700" />
              Photos d'illustration — les photos officielles de nos chantiers arrivent prochainement.
            </p>
          </Reveal>
        </div>

        {/* Filtres */}
        <Reveal delay={100}>
          <div className="mt-10 flex flex-wrap gap-2" role="group" aria-label="Filtrer les interventions par catégorie">
            {FILTERS.map((f) => {
              const count = f === "Toutes" ? PROJECTS.length : PROJECTS.filter((p) => p.category === f).length;
              const isActive = filter === f;
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  aria-pressed={isActive}
                  className={`inline-flex min-h-[44px] items-center gap-2 rounded-lg border px-4 py-2 font-display text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? "border-primary bg-primary text-white shadow-[0_8px_20px_rgb(14_49_88/0.25)]"
                      : "border-ice-200 bg-surface text-steel-600 hover:-translate-y-0.5 hover:border-frost-500/50 hover:text-primary-dark"
                  }`}
                >
                  {f}
                  <span
                    className={`rounded-md px-1.5 py-0.5 text-[11px] font-bold tabular-nums ${
                      isActive ? "bg-accent text-primary-dark" : "bg-ice-100 text-steel-500"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Grille magazine */}
        <div key={filter} className="mt-8 grid auto-rows-[230px] gap-5 sm:auto-rows-[250px] md:grid-cols-3">
          {visible.map((project, i) => {
            const isLarge = i === 0;
            return (
              <Reveal
                key={project.placeholderId}
                delay={i * 90}
                direction="scale"
                className={isLarge ? "md:col-span-2 md:row-span-2" : ""}
              >
                <article
                  className="group relative h-full w-full overflow-hidden rounded-2xl bg-primary-dark shadow-[0_14px_36px_rgb(10_36_64/0.12)]"
                  aria-label={`${project.title} — catégorie ${project.category}`}
                >
                  <img
                    src={project.src}
                    alt={project.alt}
                    width={1200}
                    height={900}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                  {/* Overlay au survol */}
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-night-950/85 via-night-950/15 to-transparent transition-opacity duration-300 group-hover:from-night-950/90"
                    aria-hidden="true"
                  />
                  {/* Badge placeholder honnête */}
                  <span className="absolute right-4 top-4 rounded-lg bg-primary-dark/70 px-2.5 py-1.5 font-display text-[10px] font-semibold uppercase tracking-[0.16em] text-ice-200/90 backdrop-blur-sm">
                    Illustration
                  </span>
                  {/* Flèche */}
                  <span
                    className="absolute left-4 top-4 flex h-10 w-10 -translate-y-1 items-center justify-center rounded-lg bg-accent text-primary-dark opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
                    aria-hidden="true"
                  >
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                  {/* Catégorie + titre */}
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                    <p className="font-display text-[11px] font-semibold uppercase tracking-[0.2em] text-frost-300">
                      {project.category}
                    </p>
                    <p className={`mt-1.5 font-display font-semibold text-white ${isLarge ? "text-2xl" : "text-lg"}`}>
                      {project.title}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
