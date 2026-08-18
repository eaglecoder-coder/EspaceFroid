import { AirVent, ArrowRight, Boxes, Factory, Refrigerator, Wrench, type LucideIcon } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

type Service = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const SERVICES: Service[] = [
  {
    icon: AirVent,
    title: "Climatisation",
    description:
      "Installation, entretien, maintenance et dépannage de systèmes de climatisation pour particuliers, commerces, bureaux et bâtiments professionnels.",
  },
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
    <section id="services" className="relative bg-ice-50 py-24 lg:py-28">
      <div className="grid-lines absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="relative mx-auto w-full max-w-7xl px-5 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="01 — Nos services"
            title="Nos solutions"
            subtitle="Des solutions de froid et de climatisation adaptées à vos besoins."
          />
          <Reveal delay={200} className="lg:pb-2">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-[0.18em] text-frost-700 transition-colors hover:text-night-800"
            >
              Discuter d'un besoin
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1.5" />
            </a>
          </Reveal>
        </div>

        {/* Grille asymétrique : 3 cartes puis 2 cartes larges */}
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {SERVICES.map((service, i) => {
            const Icon = service.icon;
            const wide = i >= 3;
            return (
              <Reveal
                key={service.title}
                delay={i * 90}
                className={wide ? "md:col-span-1 lg:col-span-3" : "lg:col-span-2"}
              >
                <article className="group relative h-full overflow-hidden rounded-lg border border-ice-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-frost-500/50 hover:shadow-[0_24px_60px_rgb(10_36_64/0.14)] sm:p-8">
                  {/* Numéro fantôme */}
                  <span
                    className="pointer-events-none absolute -top-2 right-4 font-display text-6xl font-bold text-ice-100 transition-colors duration-300 group-hover:text-frost-200"
                    aria-hidden="true"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {/* Liseré bas animé */}
                  <span
                    className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-frost-600 to-frost-400 transition-transform duration-500 group-hover:scale-x-100"
                    aria-hidden="true"
                  />
                  <span className="relative flex h-14 w-14 items-center justify-center rounded-md bg-night-900 text-frost-400 transition-all duration-300 group-hover:bg-frost-500 group-hover:text-night-900">
                    <Icon className="h-7 w-7" strokeWidth={1.8} />
                    <span
                      className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-sm bg-frost-400 transition-colors duration-300 group-hover:bg-night-900"
                      aria-hidden="true"
                    />
                  </span>
                  <h3 className="relative mt-6 font-display text-xl font-semibold text-night-900 sm:text-[22px]">
                    {service.title}
                  </h3>
                  <p className="relative mt-3 leading-relaxed text-steel-600">{service.description}</p>
                  <a
                    href="#contact"
                    className="relative mt-6 inline-flex items-center gap-2 text-sm font-bold text-frost-700 transition-colors group-hover:text-night-800"
                    aria-label={`${service.title} — demander un devis`}
                  >
                    Demander un devis
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                  </a>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
