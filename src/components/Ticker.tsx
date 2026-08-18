import { Snowflake } from "lucide-react";

const TERMS = [
  "Climatisation",
  "Froid industriel",
  "Chambres froides",
  "Splits & monoblocs",
  "Centrales frigorifiques",
  "Maintenance & dépannage",
  "Installation",
  "Yamoussoukro & environs",
];

/** Bande défilante — rythme visuel entre le hero et les services. */
export default function Ticker() {
  const row = (ariaHidden: boolean) => (
    <div className="flex shrink-0 items-center" aria-hidden={ariaHidden || undefined}>
      {TERMS.map((term) => (
        <span key={`${term}-${ariaHidden}`} className="flex items-center">
          <span className="whitespace-nowrap px-7 font-display text-sm font-semibold uppercase tracking-[0.22em] text-frost-300/90 sm:text-base">
            {term}
          </span>
          <Snowflake className="h-4 w-4 shrink-0 text-frost-500/60" />
        </span>
      ))}
    </div>
  );

  return (
    <div className="relative overflow-hidden border-y border-white/8 bg-night-800 py-4">
      <div className="ticker-track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
