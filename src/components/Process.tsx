import { ArrowRight, Lightbulb, MessagesSquare, SearchCheck, Wrench, type LucideIcon } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

type Step = {
  icon: LucideIcon;
  title: string;
  text: string;
};

const STEPS: Step[] = [
  { icon: MessagesSquare, title: "Votre besoin", text: "Vous nous présentez votre besoin." },
  { icon: SearchCheck, title: "Diagnostic", text: "Nous analysons votre installation ou votre projet." },
  { icon: Lightbulb, title: "Solution", text: "Nous vous orientons vers une solution adaptée." },
  { icon: Wrench, title: "Intervention", text: "Notre équipe intervient selon les besoins définis." },
];

/** Timeline horizontale (desktop) / verticale (mobile), ligne fine avec points. */
export default function Process() {
  return (
    <section id="processus" className="relative bg-surface py-16 sm:py-20 lg:py-[120px]">
      <div className="mx-auto w-full max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="04 — Méthode"
          title="Comment ça fonctionne ?"
          subtitle="Un processus clair, de la première prise de contact jusqu'à l'intervention."
        />

        <div className="relative mt-14">
          {/* Ligne — verticale sur mobile, horizontale sur desktop */}
          <div
            className="absolute bottom-6 left-[27px] top-6 w-px bg-ice-200 lg:bottom-auto lg:left-6 lg:right-6 lg:top-[27px] lg:h-px lg:w-auto"
            aria-hidden="true"
          />
          <ol className="relative grid gap-10 lg:grid-cols-4 lg:gap-6">
            {STEPS.map((step, i) => {
              const Icon = step.icon;
              return (
                <Reveal as="li" key={step.title} delay={i * 120}>
                  <div className="group flex gap-6 lg:flex-col lg:gap-0">
                    {/* Point sur la ligne */}
                    <span className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-ice-200 bg-surface font-display text-lg font-bold text-primary transition-all duration-200 group-hover:border-frost-500 group-hover:bg-primary group-hover:text-frost-400 group-hover:shadow-[0_10px_24px_rgb(14_49_88/0.25)]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="pt-1.5 lg:mt-6 lg:pt-0">
                      <h3 className="flex items-center gap-2.5 font-display text-xl font-semibold text-primary-dark">
                        {step.title}
                        <Icon className="h-4.5 w-4.5 text-steel-400 transition-colors duration-200 group-hover:text-frost-700" strokeWidth={1.9} />
                      </h3>
                      <p className="mt-2 max-w-[300px] leading-relaxed text-muted">{step.text}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </ol>
        </div>

        <Reveal delay={200}>
          <div className="mt-14 flex justify-center lg:mt-16">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-[0.16em] text-frost-800 transition-colors duration-200 hover:text-primary"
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
