/**
 * ============================================================
 *  IMAGES — ESPACE FROID YAMOUSSOUKRO
 * ============================================================
 *  Les visuels ci-dessous sont des IMAGES D'ILLUSTRATION
 *  (aucun logo Espace Froid, aucune réalisation inventée).
 *
 *  Pour utiliser les vraies photos de l'entreprise :
 *   1. Déposer les fichiers dans  public/images/
 *   2. Remplacer les URL ci-dessous par "/images/mon-fichier.jpg"
 *  Aucune autre modification n'est nécessaire dans le site.
 * ============================================================
 */

export const images = {
  /** Technicien installant un split — visuel principal (hero) */
  hero: "https://image.qwenlm.ai/generated-images/d947492e-cb61-495b-8a19-65884d961e2f/_result.png",
  /** Frigoriste en diagnostic sur groupe frigorifique — section À propos */
  about: "https://image.qwenlm.ai/generated-images/2c011a9f-b0b1-4804-afb9-b9bcf32d0543/_result.png",
} as const;

export type ProjectCategory = "Climatisation" | "Froid" | "Chambres froides" | "Maintenance";

export type Project = {
  /** Clé du placeholder — remplacer `src` par la photo officielle correspondante */
  placeholderId: string;
  src: string;
  alt: string;
  title: string;
  category: ProjectCategory;
};

/** Galerie : photos d'illustration en attente des photos officielles. */
export const PROJECTS: Project[] = [
  {
    placeholderId: "REAL_PROJECT_IMAGE_01",
    src: "https://image.qwenlm.ai/generated-images/f68bb7dc-87b1-47c0-9795-3c5860b3f792/_result.png",
    alt: "Climatiseur split installé dans un salon — photo d'illustration",
    title: "Climatisation résidentielle",
    category: "Climatisation",
  },
  {
    placeholderId: "REAL_PROJECT_IMAGE_02",
    src: "https://image.qwenlm.ai/generated-images/050a8b68-b64f-4876-8fac-248aefe40cac/_result.png",
    alt: "Salle de machines avec centrales frigorifiques — photo d'illustration",
    title: "Centrale frigorifique",
    category: "Froid",
  },
  {
    placeholderId: "REAL_PROJECT_IMAGE_03",
    src: "https://image.qwenlm.ai/generated-images/3710ee68-3d61-4efa-a727-386473382472/_result.png",
    alt: "Intérieur d'une chambre froide professionnelle — photo d'illustration",
    title: "Chambre froide professionnelle",
    category: "Chambres froides",
  },
  {
    placeholderId: "REAL_PROJECT_IMAGE_04",
    src: "https://image.qwenlm.ai/generated-images/d557f21d-7c6b-4634-9ceb-5cdef50fbcc6/_result.png",
    alt: "Technicien réalisant une maintenance préventive — photo d'illustration",
    title: "Maintenance préventive",
    category: "Maintenance",
  },
];
