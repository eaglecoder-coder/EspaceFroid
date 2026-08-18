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

  const fieldClass =
    "w-full rounded-lg border border-ice-200 bg-ice-50 px-4 py-3.5 text-primary-dark placeholder:text-steel-400 transition-all duration-200 hover:border-ice-200 focus:border-frost-600 focus:bg-surface focus:shadow-[0_0_0_4px_rgb(43_212_244/0.14)] focus:outline-none";

  return (
    <section id="contact" className="relative overflow-hidden bg-surface py-16 sm:py-20 lg:py-[120px]">
      <div className="absolute -right-40 top-0 h-[380px] w-[380px] rounded-full bg-frost-500/[0.06] blur-[110px]" aria-hidden="true" />
      <div className="relative mx-auto w-full max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="06 — Contact"
          title="Parlons de votre projet"
          subtitle="Décrivez votre besoin : installation, maintenance, dépannage ou fourniture d'équipements frigorifiques."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          {/* ---- Coordonnées à gauche ---- */}
          <Reveal direction="left">
            <div className="relative h-full overflow-hidden rounded-[20px] bg-primary-dark p-7 sm:p-9">
              <div className="grid-lines-dark absolute inset-0" aria-hidden="true" />
              <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-frost-600/12 blur-[80px]" aria-hidden="true" />
              <div className="relative flex h-full flex-col">
                <h3 className="font-display text-xl font-semibold text-white">Nos coordonnées</h3>
                <p className="mt-2 max-w-[420px] text-sm leading-relaxed text-ice-200/55">
                  Espace Froid — {company.city}, {company.country}. Intervention à {company.city} et dans ses environs.
                </p>

                <ul className="mt-8 space-y-6">
                  {items.map((item) => {
                    const Icon = item.icon;
                    const inner = (
                      <>
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/[0.06] text-frost-400 transition-colors duration-200 group-hover:bg-accent group-hover:text-primary-dark">
                          <Icon className="h-5 w-5" />
                        </span>
                        <span>
                          <span className="block font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-ice-200/45">
                            {item.label}
                          </span>
                          <span className="mt-1 block text-[15px] font-semibold leading-snug text-white">
                            {item.value}
                          </span>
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

                <p className="mt-auto border-t border-white/10 pt-6 text-[13px] leading-relaxed text-ice-200/45">
                  Les coordonnées téléphoniques et email officielles seront publiées prochainement sur cette page.
                </p>
              </div>
            </div>
          </Reveal>

          {/* ---- Formulaire à droite ---- */}
          <Reveal direction="right" delay={110}>
            <form
              onSubmit={handleSubmit}
              className="rounded-[20px] border border-ice-200 bg-surface p-7 shadow-[0_18px_48px_rgb(10_36_64/0.07)] sm:p-9"
              aria-label="Formulaire de demande de devis"
            >
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="nom" className="mb-2 block text-sm font-bold text-primary-dark">
                    Nom complet <span className="text-frost-700">*</span>
                  </label>
                  <input
                    id="nom"
                    name="nom"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Votre nom"
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label htmlFor="telephone" className="mb-2 block text-sm font-bold text-primary-dark">
                    Téléphone <span className="text-frost-700">*</span>
                  </label>
                  <input
                    id="telephone"
                    name="telephone"
                    type="tel"
                    required
                    autoComplete="tel"
                    placeholder="+225 …"
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-bold text-primary-dark">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="vous@exemple.ci"
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label htmlFor="besoin" className="mb-2 block text-sm font-bold text-primary-dark">
                    Type de besoin <span className="text-frost-700">*</span>
                  </label>
                  <select id="besoin" name="besoin" required defaultValue="" className={fieldClass}>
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
                  <label htmlFor="message" className="mb-2 block text-sm font-bold text-primary-dark">
                    Message <span className="text-frost-700">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    placeholder="Décrivez votre projet ou votre besoin : type d'équipement, superficie, panne constatée…"
                    className={`${fieldClass} resize-none`}
                  />
                </div>
              </div>

              <button
                type="submit"
                className="group mt-8 inline-flex w-full items-center justify-center gap-2.5 rounded-[11px] bg-primary px-7 py-4 font-display text-base font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary-dark hover:shadow-[0_14px_34px_rgb(7_26_48/0.3)] active:translate-y-0 sm:w-auto"
              >
                Envoyer ma demande
                <Send className="h-4.5 w-4.5 text-frost-400 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
              </button>

              <div aria-live="polite">
                {status && (
                  <p
                    className={`mt-4 rounded-lg border px-4 py-3 text-sm font-medium ${
                      status.type === "success"
                        ? "border-frost-500/40 bg-frost-400/10 text-primary"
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
