import { BrainCircuit, MapPin, Timer, Users, Wrench, type LucideIcon } from "lucide-react";
import Reveal from "./Reveal";

type TrustItem = { icon: LucideIcon; label: string };

const ITEMS: TrustItem[] = [
  { icon: BrainCircuit, label: "Expertise technique" },
  { icon: MapPin, label: "Proximité" },
  { icon: Wrench, label: "Maintenance" },
  { icon: Timer, label: "Dépannage" },
  { icon: Users, label: "Particuliers & professionnels" },
];

/** Bande de réassurance compacte, juste après le Hero. */
export default function TrustBar() {
  return (
    <section aria-label="Points forts d'Espace Froid" className="border-y border-ice-200 bg-surface">
      <div className="mx-auto w-full max-w-7xl px-5 lg:px-8">
        <ul className="flex flex-wrap items-center justify-center gap-x-4 gap-y-3 py-6 sm:justify-between sm:py-7">
          {ITEMS.map((item, i) => {
            const Icon = item.icon;
            return (
              <Reveal as="li" key={item.label} delay={i * 70}>
                <span className="group flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-ice-100 text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-frost-400">
                    <Icon className="h-4.5 w-4.5" strokeWidth={1.9} />
                  </span>
                  <span className="font-display text-[13px] font-semibold uppercase tracking-[0.14em] text-steel-700">
                    {item.label}
                  </span>
                </span>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
