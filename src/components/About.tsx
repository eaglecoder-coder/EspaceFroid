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
    <section id="apropos" className="relative overflow-hidden bg-white py-24 lg:py-28">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-14 px-5 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20 lg:px-8">
        {/* ---- Visuel ---- */}
        <Reveal direction="left" className="relative">
          <div
            className="absolute -inset-3 -translate-x-4 translate-y-4 rounded-lg border border-night-800/15"
            aria-hidden="true"
          />
          <div className="group relative overflow-hidden rounded-lg shadow-[0_30px_70px_rgb(10_36_64/0.2)]">
            <img
              src={images.about}
              alt="Frigoriste Espace Froid réalisant un diagnostic sur un groupe frigorifique"
              width={1200}
              height={900}
              loading="lazy"
              className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-night-950/70 via-transparent to-transparent" aria-hidden="true" />
            <div className="absolute bottom-0 left-0 flex items-center gap-2.5 p-5 font-display text-sm font-semibold text-white">
              <span className="h-2 w-2 rounded-full bg-frost-400" aria-hidden="true" />
              Diagnostic, installation &amp; maintenance sur site
            </div>
          </div>
          {/* Badge domaine */}
          <div className="absolute -right-3 -top-5 rotate-3 rounded-md bg-night-900 px-5 py-3 shadow-xl sm:-right-6">
            <p className="font-display text-[10px] uppercase tracking-[0.24em] text-frost-400">Domaine</p>
            <p className="mt-0.5 font-display text-sm font-bold text-white">Froid &amp; Climatisation</p>
          </div>
        </Reveal>

        {/* ---- Contenu ---- */}
        <div>
          <SectionHeading
            eyebrow="02 — À propos"
            title="Espace Froid, votre partenaire technique à Yamoussoukro"
          />
          <Reveal delay={200}>
            <p className="mt-6 text-lg leading-relaxed text-steel-600">
              Espace Froid accompagne ses clients dans leurs besoins en froid et en climatisation. L'entreprise
              intervient notamment dans l'installation, la maintenance et le dépannage de différents équipements
              frigorifiques et systèmes de climatisation.
            </p>
            <p className="mt-4 leading-relaxed text-steel-600">
              Son savoir-faire couvre les groupes frigorifiques tels que monoblocs, splits, armoires, centrales et
              autres équipements — pour des projets d'installation comme pour l'entretien et le dépannage, à
              Yamoussoukro et dans ses environs.
            </p>
          </Reveal>

          {/* Carte d'informations factuelles */}
          <div className="mt-9 grid gap-4 sm:grid-cols-2">
            {INFOS.map((info, i) => {
              const Icon = info.icon;
              return (
                <Reveal key={info.label} delay={260 + i * 80}>
                  <div className="group h-full rounded-md border border-ice-200 bg-ice-50 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-frost-500/50 hover:bg-white hover:shadow-[0_16px_40px_rgb(10_36_64/0.1)]">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-night-900 text-frost-400 transition-colors duration-300 group-hover:bg-frost-500 group-hover:text-night-900">
                        <Icon className="h-5 w-5" strokeWidth={1.8} />
                      </span>
                      <p className="font-display text-[11px] font-semibold uppercase tracking-[0.2em] text-steel-500">
                        {info.label}
                      </p>
                    </div>
                    <p className="mt-3 font-semibold leading-snug text-night-900">{info.value}</p>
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
