import Reveal from "./Reveal";

type Props = {
  /** Libellé technique au-dessus du titre (ex: "02 — Services") */
  eyebrow: string;
  title: string;
  subtitle?: string;
  /** Variante sombre (sections nuit) */
  dark?: boolean;
  className?: string;
};

/** En-tête de section réutilisable avec filets et hiérarchie forte. */
export default function SectionHeading({ eyebrow, title, subtitle, dark, className = "" }: Props) {
  return (
    <div className={`max-w-3xl ${className}`}>
      <Reveal>
        <p
          className={`flex items-center gap-3 font-display text-[13px] font-semibold uppercase tracking-[0.22em] ${
            dark ? "text-frost-400" : "text-frost-700"
          }`}
        >
          <span className={`h-px w-10 ${dark ? "bg-frost-400" : "bg-frost-600"}`} aria-hidden="true" />
          {eyebrow}
        </p>
      </Reveal>
      <Reveal delay={90}>
        <h2
          className={`mt-4 font-display text-3xl font-bold leading-[1.08] sm:text-4xl lg:text-[44px] ${
            dark ? "text-white" : "text-primary-dark"
          }`}
        >
          {title}
        </h2>
      </Reveal>
      {subtitle && (
        <Reveal delay={170}>
          <p className={`mt-4 max-w-[640px] text-lg leading-relaxed ${dark ? "text-ice-200/70" : "text-steel-600"}`}>
            {subtitle}
          </p>
        </Reveal>
      )}
    </div>
  );
}
