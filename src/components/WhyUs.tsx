import { BrainCircuit, Briefcase, MapPin, Timer, type LucideIcon } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

type Reason = {
  icon: LucideIcon;
  title: string;
  text: string;
};

const REASONS: Reason[] = [
  {
    icon: BrainCircuit,
    title: "Expertise technique",
    text: "Des compétences adaptées aux installations de froid et de climatisation.",
  },
  {
    icon: MapPin,
    title: "Proximité",
    text: "Une entreprise implantée à Yamoussoukro, au plus près de ses clients.",
  },
  {
    icon: Timer,
    title: "Réactivité",
    text: "Une approche orientée diagnostic, intervention et résolution des problèmes.",
  },
  {
    icon: Briefcase,
    title: "Solutions adaptées",
    text: "Des solutions adaptées aux besoins des particuliers comme des professionnels.",
  },
];

/** Composition éditoriale légère : grand numéro, titre, description, icône discrète. */
export default function WhyUs() {
  return (
    <section id="pourquoi" className="relative bg-background py-16 sm:py-20 lg:py-[120px]">
      <div className="mx-auto w-full max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="03 — Nos engagements"
          title="Pourquoi faire confiance à Espace Froid ?"
          subtitle="Une approche sérieuse du froid et de la climatisation, au service de vos installations."
        />

        <div className="mt-12 grid gap-x-14 gap-y-12 sm:grid-cols-2">
          {REASONS.map((reason, i) => {
            const Icon = reason.icon;
            return (
              <Reveal key={reason.title} delay={(i % 2) * 100}>
                <article className="group flex gap-6 border-t border-ice-200 pt-7 transition-colors duration-200 sm:gap-8">
                  <span
                    className="font-display text-5xl font-bold leading-none text-primary/[0.09] transition-colors duration-200 group-hover:text-frost-500/60 sm:text-6xl"
                    aria-hidden="true"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <div className="flex items-center gap-3">
                      <h3 className="font-display text-xl font-semibold text-primary-dark">{reason.title}</h3>
                      <Icon className="h-5 w-5 text-steel-400 transition-colors duration-200 group-hover:text-frost-700" strokeWidth={1.9} />
                    </div>
                    <p className="mt-2.5 max-w-[460px] leading-relaxed text-muted">{reason.text}</p>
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
