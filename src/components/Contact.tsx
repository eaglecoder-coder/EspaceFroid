import { useState, type FormEvent } from "react";
import { Mail, MapPin, PhoneCall, Send, type LucideIcon } from "lucide-react";
import { company, links } from "../config/company";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import WhatsAppIcon from "./icons/WhatsAppIcon";

const NEED_TYPES = [
  "Climatisation",
  "Froid industriel",
  "Chambre froide",
  "Maintenance",
  "Dépannage",
  "Équipement",
  "Autre",
];

type ContactItem = {
  icon: LucideIcon | typeof WhatsAppIcon;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
};

export default function Contact() {
  const [status, setStatus] = useState<{ type: "info" | "success" | "error"; text: string } | null>(null);

  const items: ContactItem[] = [
    {
      icon: MapPin,
      label: "Adresse",
      value: `${company.address} — ${company.city}, ${company.country} (${company.postalBox})`,
    },
    { icon: PhoneCall, label: "Téléphone", value: company.phone, href: links.tel },
    {
      icon: WhatsAppIcon,
      label: "WhatsApp",
      value: company.whatsapp,
      href: links.whatsapp(),
      external: true,
    },
    { icon: Mail, label: "Email", value: company.email, href: links.mailto },
  ];

  /**
   * Envoi du formulaire.
   * - Si `company.formEndpoint` est renseigné (Formspree / Resend / Cloudflare
   *   Workers), la demande est transmise en JSON.
   * - Sinon, la demande est préremplie dans WhatsApp : aucun faux accusé
   *   d'envoi n'est affiché.
   */
  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      nom: String(data.get("nom") ?? ""),
      telephone: String(data.get("telephone") ?? ""),
      email: String(data.get("email") ?? ""),
      besoin: String(data.get("besoin") ?? ""),
      message: String(data.get("message") ?? ""),
    };

    if (company.formEndpoint) {
      try {
        setStatus({ type: "info", text: "Envoi de votre demande en cours…" });
        const res = await fetch(company.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        setStatus({
          type: "success",
          text: "Merci ! Votre demande a bien été envoyée. Nous revenons vers vous rapidement.",
        });
        form.reset();
      } catch {
        setStatus({
          type: "error",
          text: "L'envoi a échoué. Merci de réessayer ou de nous contacter directement sur WhatsApp.",
        });
      }
      return;
    }

    /* Pas encore d'endpoint : redirection WhatsApp avec la demande préremplie */
    const whatsappMessage = [
      "Bonjour Espace Froid, je souhaite obtenir des informations concernant vos services de froid et climatisation.",
      "",
      `• Nom : ${payload.nom}`,
      `• Téléphone : ${payload.telephone}`,
      payload.email ? `• Email : ${payload.email}` : "",
      `• Type de besoin : ${payload.besoin}`,
      `• Message : ${payload.message}`,
    ]
      .filter(Boolean)
      .join("\n");
    window.open(links.whatsapp(whatsappMessage), "_blank", "noopener,noreferrer");
    setStatus({
      type: "success",
      text: "WhatsApp s'ouvre avec votre demande préremplie — il ne reste qu'à l'envoyer.",
    });
  }

  const inputClass =
    "w-full rounded-md border border-ice-200 bg-ice-50 px-4 py-3.5 text-night-900 placeholder:text-steel-400 transition-all duration-300 focus:border-frost-600 focus:bg-white focus:shadow-[0_0_0_4px_rgb(43_212_244/0.14)] focus:outline-none";

  return (
    <section id="contact" className="relative overflow-hidden bg-white py-24 lg:py-28">
      <div
        className="absolute -right-40 top-0 h-[420px] w-[420px] rounded-full bg-frost-500/[0.07] blur-[110px]"
        aria-hidden="true"
      />
      <div className="relative mx-auto w-full max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="07 — Contact"
          title="Parlons de votre projet"
          subtitle="Décrivez votre besoin : installation, maintenance, dépannage ou fourniture d'équipements frigorifiques."
        />

        <div className="mt-14 grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {/* ---- Coordonnées ---- */}
          <Reveal direction="left">
            <div className="relative overflow-hidden rounded-lg bg-night-900 p-8 sm:p-10">
              <div className="grid-lines-dark absolute inset-0" aria-hidden="true" />
              <div
                className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-frost-600/15 blur-[80px]"
                aria-hidden="true"
              />
              <div className="relative">
                <h3 className="font-display text-xl font-semibold text-white">Nos coordonnées</h3>
                <p className="mt-2 text-sm leading-relaxed text-ice-200/60">
                  Espace Froid — {company.city}, {company.country}. Intervention à {company.city} et dans ses environs.
                </p>

                <ul className="mt-8 space-y-6">
                  {items.map((item) => {
                    const Icon = item.icon;
                    const inner = (
                      <>
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-white/[0.06] text-frost-400 transition-all duration-300 group-hover:bg-frost-500 group-hover:text-night-900">
                          <Icon className="h-5 w-5" />
                        </span>
                        <span>
                          <span className="block font-display text-[11px] font-semibold uppercase tracking-[0.2em] text-ice-200/50">
                            {item.label}
                          </span>
                          <span className="mt-1 block font-semibold leading-snug text-white">{item.value}</span>
                        </span>
                      </>
                    );
                    return (
                      <li key={item.label}>
                        {item.href ? (
                          <a
                            href={item.href}
                            className="group flex items-start gap-4"
                            {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                          >
                            {inner}
                          </a>
                        ) : (
                          <div className="group flex items-start gap-4">{inner}</div>
                        )}
                      </li>
                    );
                  })}
                </ul>

                <p className="mt-9 border-t border-white/10 pt-6 text-[13px] leading-relaxed text-ice-200/50">
                  Les coordonnées téléphoniques et email officielles seront publiées prochainement sur cette page.
                </p>
              </div>
            </div>
          </Reveal>

          {/* ---- Formulaire ---- */}
          <Reveal direction="right" delay={120}>
            <form
              onSubmit={handleSubmit}
              className="rounded-lg border border-ice-200 bg-white p-7 shadow-[0_24px_60px_rgb(10_36_64/0.08)] sm:p-9"
              aria-label="Formulaire de demande de devis"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="nom" className="mb-2 block text-sm font-bold text-night-900">
                    Nom complet <span className="text-frost-700">*</span>
                  </label>
                  <input
                    id="nom"
                    name="nom"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Votre nom"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="telephone" className="mb-2 block text-sm font-bold text-night-900">
                    Téléphone <span className="text-frost-700">*</span>
                  </label>
                  <input
                    id="telephone"
                    name="telephone"
                    type="tel"
                    required
                    autoComplete="tel"
                    placeholder="+225 …"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-bold text-night-900">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="vous@exemple.ci"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="besoin" className="mb-2 block text-sm font-bold text-night-900">
                    Type de besoin <span className="text-frost-700">*</span>
                  </label>
                  <select id="besoin" name="besoin" required defaultValue="" className={inputClass}>
                    <option value="" disabled>
                      Sélectionnez…
                    </option>
                    {NEED_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="message" className="mb-2 block text-sm font-bold text-night-900">
                    Message <span className="text-frost-700">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    placeholder="Décrivez votre projet ou votre besoin : type d'équipement, superficie, panne constatée…"
                    className={`${inputClass} resize-none`}
                  />
                </div>
              </div>

              <button
                type="submit"
                className="group mt-7 inline-flex w-full items-center justify-center gap-2.5 rounded-md bg-night-900 px-7 py-4 font-display text-base font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-night-800 hover:shadow-[0_16px_40px_rgb(7_26_48/0.35)] sm:w-auto"
              >
                Envoyer ma demande
                <Send className="h-4.5 w-4.5 text-frost-400 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
              </button>

              <div aria-live="polite">
                {status && (
                  <p
                    className={`mt-4 rounded-md border px-4 py-3 text-sm font-medium ${
                      status.type === "success"
                        ? "border-frost-500/40 bg-frost-400/10 text-night-800"
                        : status.type === "error"
                          ? "border-red-300 bg-red-50 text-red-800"
                          : "border-ice-200 bg-ice-50 text-steel-600"
                    }`}
                  >
                    {status.text}
                  </p>
                )}
              </div>

              <p className="mt-5 text-[13px] leading-relaxed text-steel-400">
                En attendant l'activation de l'envoi direct, votre demande s'ouvre préremplie dans WhatsApp — aucune
                donnée n'est stockée par ce site.
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
