/**
 * ============================================================
 *  CONFIGURATION CENTRALE — ESPACE FROID YAMOUSSOUKRO
 * ============================================================
 *  Toutes les coordonnées sensibles sont centralisées ici.
 *  Pour activer le site avec les coordonnées officielles,
 *  il suffit de remplacer les valeurs ci-dessous :
 *    - PHONE_NUMBER     → numéro de téléphone officiel
 *    - WHATSAPP_NUMBER  → numéro WhatsApp (format international, sans "+")
 *    - EMAIL_ADDRESS    → adresse email officielle
 * ============================================================
 */
export const company = {
  name: "Espace Froid",
  fullName: "Espace Froid Yamoussoukro",
  city: "Yamoussoukro",
  country: "Côte d'Ivoire",
  address: "Quartier Habitat, Rond-point du Château",
  postalBox: "BP 144",
  phone: "PHONE_NUMBER",
  whatsapp: "WHATSAPP_NUMBER",
  email: "EMAIL_ADDRESS",
  /**
   * Endpoint du formulaire (Formspree, Resend API ou Cloudflare Workers).
   * Tant que vide : le formulaire redirige la demande via WhatsApp.
   * Exemple : "https://formspree.io/f/XXXXXXXX"
   */
  formEndpoint: "",
} as const;

/** Message prérempli du bouton WhatsApp flottant. */
export const WHATSAPP_DEFAULT_MESSAGE =
  "Bonjour Espace Froid, je souhaite obtenir des informations concernant vos services de froid et climatisation.";

/** Liens calculés depuis la configuration centrale. */
export const links = {
  tel: `tel:${company.phone.replace(/\s/g, "")}`,
  whatsapp: (message: string = WHATSAPP_DEFAULT_MESSAGE) =>
    `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(message)}`,
  mailto: `mailto:${company.email}`,
};
