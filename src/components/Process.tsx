import { Lightbulb, MessagesSquare, SearchCheck, HardHat, Wrench, type LucideIcon } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

type Step = {
  icon: LucideIcon;
  title: string;
  text: string;
};

const STEPS: Step[] = [
  { icon: MessagesSquare, title: "Échange", text: "Vous nous présentez votre besoin." },
  { icon: SearchCheck, title: "Diagnostic", text: "Nous analysons votre installation ou votre projet." },
  { icon: Lightbulb, title: "Proposition", text: "Nous vous orientons vers une solution adaptée." },
  { icon: HardHat, title: "Intervention", text: "Notre équipe intervient selon les besoins définis." },
];

export default function Process() {
  return (
    <section id="processus" className="relative bg-white py-24 lg:py-28">
      <div className="mx-auto w-full max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="05 — Méthode"
          title="Comment ça fonctionne ?"
          subtitle="Un processus clair, de la première prise de contact jusqu'à l'intervention."
        />

        <div className="relative mt-16">
          {/* Ligne de liaison pointillée */}
          <div
            className="absolute left-[12%] right-[12%] top-7 hidden border-t-2 border-dashed border-ice-200 lg:block"
            aria-hidden="true"
          />
          <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {STEPS.map((step, i) => {
              const Icon = step.icon;
              return (
                <Reveal as="li" key={step.title} delay={i * 130} className="relative">
                  <div className="group flex flex-col items-start">
                    <div className="relative z-10 flex items-center gap-4">
                      <span className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-ice-200 bg-white text-night-800 transition-all duration-300 group-hover:border-frost-500 group-hover:bg-frost-500 group-hover:text-night-900 group-hover:shadow-[0_12px_30px_rgb(43_212_244/0.35)]">
                        <Icon className="h-6 w-6" strokeWidth={1.8} />
                      </span>
                      <span
                        className="font-display text-5xl font-bold leading-none text-night-900/[0.08] transition-colors duration-300 group-hover:text-frost-500/30"
                        aria-hidden="true"
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-xl font-semibold text-night-900">{step.title}</h3>
                    <p className="mt-2 leading-relaxed text-steel-600">{step.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </ol>
        </div>

        <Reveal delay={220}>
          <div className="mt-14 flex justify-center">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2.5 rounded-md border-2 border-night-900 px-7 py-3.5 font-display text-sm font-semibold text-night-900 transition-all duration-300 hover:-translate-y-0.5 hover:bg-night-900 hover:text-frost-400"
            >
              <Wrench className="h-4 w-4" />
              Demander une intervention
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
