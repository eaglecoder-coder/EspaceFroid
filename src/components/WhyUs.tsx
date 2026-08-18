import { BrainCircuit, MapPin, Timer, Briefcase, type LucideIcon } from "lucide-react";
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
    title: "Solutions professionnelles",
    text: "Des solutions adaptées aux besoins des particuliers comme des professionnels.",
  },
];

export default function WhyUs() {
  return (
    <section id="pourquoi" className="relative bg-ice-100 py-24 lg:py-28">
      <div className="mx-auto w-full max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="03 — Nos engagements"
          title="Pourquoi choisir Espace Froid ?"
          subtitle="Une approche sérieuse du froid et de la climatisation, au service de vos installations."
        />

        <div className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {REASONS.map((reason, i) => {
            const Icon = reason.icon;
            return (
              <Reveal key={reason.title} delay={i * 110}>
                <article className="group relative border-t-2 border-night-900/10 pt-7 transition-colors duration-300 hover:border-frost-500">
                  {/* Numéro en creux */}
                  <span
                    className="pointer-events-none absolute -top-6 right-0 font-display text-[64px] font-bold leading-none text-night-900/[0.06] transition-colors duration-300 group-hover:text-frost-500/15"
                    aria-hidden="true"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="flex h-12 w-12 items-center justify-center rounded-md bg-night-900 text-frost-400 transition-all duration-300 group-hover:-translate-y-1 group-hover:bg-frost-500 group-hover:text-night-900 group-hover:shadow-[0_12px_28px_rgb(43_212_244/0.35)]">
                    <Icon className="h-6 w-6" strokeWidth={1.8} />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-semibold text-night-900">
                    <span className="mr-2 font-bold text-frost-700">{String(i + 1).padStart(2, "0")}</span>
                    {reason.title}
                  </h3>
                  <p className="mt-2.5 leading-relaxed text-steel-600">{reason.text}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
