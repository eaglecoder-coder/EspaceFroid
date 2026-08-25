import { Compass, Mailbox, MapPin, Snowflake, type LucideIcon } from "lucide-react";
import { company } from "../config/company";
import { images } from "../config/images";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

type InfoItem = {
  icon: LucideIcon;
  label: string;
  value: string;
};

const INFOS: InfoItem[] = [
  { icon: Compass, label: "Localisation", value: `${company.city}, ${company.country}` },
  { icon: MapPin, label: "Adresse", value: company.address },
  { icon: Mailbox, label: "Boîte postale", value: company.postalBox },
  { icon: Snowflake, label: "Domaine", value: "Froid & Climatisation" },
];

export default function About() {
  return (
    <section id="apropos" className="relative overflow-hidden bg-surface py-16 sm:py-20 lg:py-[120px]">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-5 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16 lg:px-8">
        {/* ---- Grande image à gauche ---- */}
        <Reveal direction="left" className="relative">
          <div
            className="absolute -inset-2.5 -translate-x-3 translate-y-3 rounded-[24px] border border-primary/12"
            aria-hidden="true"
          />
          <div className="group relative overflow-hidden rounded-[20px] shadow-[0_26px_60px_rgb(10_36_64/0.16)]">
            <img
              src={images.about}
              alt="Frigoriste Espace Froid réalisant un diagnostic sur un groupe frigorifique"
              width={1200}
              height={900}
              loading="lazy"
              className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-night-950/60 via-transparent to-primary-dark/10"
              aria-hidden="true"
            />
            <p className="absolute bottom-4 left-4 flex items-center gap-2.5 rounded-lg bg-primary-dark/80 px-4 py-2.5 font-display text-[13px] font-semibold text-white backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-frost-400" aria-hidden="true" />
              Diagnostic, installation &amp; maintenance sur site
            </p>
          </div>
        </Reveal>

        {/* ---- Texte éditorial à droite ---- */}
        <div>
          <SectionHeading eyebrow="À propos d'Espace Froid" title="Le froid, notre expertise." />
          <Reveal delay={160}>
            <p className="mt-6 max-w-[640px] text-lg leading-relaxed text-steel-600">
              Espace Froid accompagne ses clients dans leurs besoins en froid et en climatisation. L'entreprise
              intervient notamment dans l'installation, la maintenance et le dépannage de différents équipements
              frigorifiques et systèmes de climatisation.
            </p>
            <p className="mt-4 max-w-[640px] leading-relaxed text-muted">
              Monoblocs, splits, armoires, centrales et autres équipements — à Yamoussoukro et dans ses environs.
            </p>
          </Reveal>

          {/* Repères factuels */}
          <div className="mt-9 grid gap-4 sm:grid-cols-2">
            {INFOS.map((info, i) => {
              const Icon = info.icon;
              return (
                <Reveal key={info.label} delay={220 + i * 70}>
                  <div className="group h-full rounded-xl border border-ice-200 bg-background p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-frost-500/40 hover:bg-surface hover:shadow-[0_12px_30px_rgb(10_36_64/0.08)]">
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary text-frost-400 transition-colors duration-200 group-hover:bg-accent group-hover:text-primary-dark">
                        <Icon className="h-4.5 w-4.5" strokeWidth={1.9} />
                      </span>
                      <p className="font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-steel-500">
                        {info.label}
                      </p>
                    </div>
                    <p className="mt-3 text-[15px] font-semibold leading-snug text-primary-dark">{info.value}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
