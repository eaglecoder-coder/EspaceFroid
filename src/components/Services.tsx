import { AirVent, ArrowRight, Boxes, Factory, Refrigerator, Wrench, type LucideIcon } from "lucide-react";
import { PROJECTS } from "../config/images";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

type Service = {
  icon: LucideIcon;
  title: string;
  description: string;
};

/* Carte principale (Climatisation) + 4 cartes secondaires */
const FEATURED: Service = {
  icon: AirVent,
  title: "Climatisation",
  description:
    "Installation, entretien, maintenance et dépannage de systèmes de climatisation pour particuliers, commerces, bureaux et bâtiments professionnels.",
};

const SERVICES: Service[] = [
  {
    icon: Factory,
    title: "Froid industriel",
    description:
      "Solutions frigorifiques pour les besoins professionnels et industriels : groupes frigorifiques, centrales et équipements spécialisés.",
  },
  {
    icon: Refrigerator,
    title: "Chambres froides",
    description:
      "Installation et maintenance de solutions de conservation par le froid adaptées aux activités professionnelles.",
  },
  {
    icon: Wrench,
    title: "Maintenance & dépannage",
    description:
      "Diagnostic, entretien préventif, maintenance corrective et intervention sur les installations frigorifiques et de climatisation.",
  },
  {
    icon: Boxes,
    title: "Équipements & composants",
    description:
      "Fourniture de composants et équipements nécessaires aux installations frigorifiques et de climatisation.",
  },
];

export default function Services() {
  return (
    <section id="services" className="relative bg-background py-16 sm:py-20 lg:py-[110px]">
      <div className="grid-lines absolute inset-0 opacity-50" aria-hidden="true" />
      <div className="relative mx-auto w-full max-w-7xl px-5 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="01 — Nos services"
            title="Nos solutions"
            subtitle="Des solutions de froid et de climatisation adaptées à vos besoins."
          />
          <Reveal delay={180} className="lg:pb-2">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-[0.16em] text-frost-800 transition-colors duration-200 hover:text-primary"
            >
              Discuter d'un besoin
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1.5" />
            </a>
          </Reveal>
        </div>

        {/* Grille asymétrique : grande carte image + 4 cartes secondaires */}
        <div className="mt-12 grid gap-5 lg:grid-cols-5 lg:gap-6">
          {/* Carte principale — Climatisation */}
          <Reveal className="lg:col-span-2">
            <article className="group relative flex h-full min-h-[420px] flex-col justify-end overflow-hidden rounded-[20px] bg-primary-dark shadow-[0_18px_44px_rgb(10_36_64/0.14)]">
              <img
                src={PROJECTS[0].src}
                alt=""
                aria-hidden="true"
                loading="lazy"
                width={1200}
                height={900}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-night-950/90 via-primary-dark/45 to-primary-dark/15 transition-opacity duration-300"
                aria-hidden="true"
              />
              <div className="relative z-10 p-7 sm:p-8">
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-primary-dark shadow-[0_10px_24px_rgb(43_212_244/0.35)]">
                    <FEATURED.icon className="h-6 w-6" strokeWidth={1.9} />
                  </span>
                  <span className="font-display text-4xl font-bold text-white/25" aria-hidden="true">
                    01
                  </span>
                </div>
                <h3 className="mt-5 font-display text-2xl font-semibold text-white sm:text-[26px]">
                  {FEATURED.title}
                </h3>
                <p className="mt-2.5 max-w-[440px] leading-relaxed text-ice-200/80">{FEATURED.description}</p>
                <a
                  href="#contact"
                  className="group/link mt-6 inline-flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-[0.14em] text-frost-300 transition-colors duration-200 hover:text-frost-200"
                  aria-label="Climatisation — demander un devis"
                >
                  Demander un devis
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-frost-400/40 transition-all duration-200 group-hover/link:translate-x-1 group-hover/link:bg-accent group-hover/link:text-primary-dark">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </a>
              </div>
            </article>
          </Reveal>

          {/* Cartes secondaires */}
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-3 lg:gap-6">
            {SERVICES.map((service, i) => {
              const Icon = service.icon;
              return (
                <Reveal key={service.title} delay={80 + i * 80}>
                  <article className="group relative flex h-full flex-col rounded-2xl border border-ice-200 bg-surface p-6 transition-all duration-200 hover:-translate-y-1 hover:border-frost-500/40 hover:bg-ice-50 hover:shadow-[0_16px_40px_rgb(10_36_64/0.1)] sm:p-7">
                    <div className="flex items-center justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-frost-400 transition-colors duration-200 group-hover:bg-accent group-hover:text-primary-dark">
                        <Icon className="h-5.5 w-5.5" strokeWidth={1.9} />
                      </span>
                      <span
                        className="font-display text-3xl font-bold text-primary/[0.08] transition-colors duration-200 group-hover:text-frost-500/40"
                        aria-hidden="true"
                      >
                        {String(i + 2).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-lg font-semibold text-primary-dark sm:text-xl">
                      {service.title}
                    </h3>
                    <p className="mt-2 flex-1 text-[15px] leading-relaxed text-muted">{service.description}</p>
                    <a
                      href="#contact"
                      className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-frost-800 opacity-0 transition-all duration-200 group-hover:opacity-100"
                      aria-label={`${service.title} — demander un devis`}
                    >
                      Devis
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </a>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
