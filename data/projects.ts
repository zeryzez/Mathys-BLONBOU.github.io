// Liste des projets. Pour en ajouter un : copie un bloc et change le `slug`.
// Image (.webp) et vidéo (.mp4) sont optionnelles : dépose-les dans public/projets/.
// L'ordre du tableau est l'ordre d'affichage.

export type Project = {
  slug: string;
  title: string;
  year: number;
  summary: string;
  description: string[];
  highlights?: string[];
  category: "Web" | "Outil" | "Jeu vidéo" | "Application";
  context: "Projet perso" | "Projet d'école" | "Alternance" | "Stage";
  status: "Terminé" | "En cours";
  tech: string[];
  image?: string;
  video?: string;
  github?: string;
  demo?: string;
};

// TODO: compléter avec les projets d'alternance / de stage / d'école d'ingé.
export const projects: Project[] = [
  {
    slug: "mail-tracker",
    title: "Mail Tracker",
    year: 2025,
    summary: "Suivi d'ouverture d'e-mails par pixel invisible, en serverless.",
    description: [
      "Un outil pour savoir si un e-mail a été ouvert : chaque message envoie un pixel transparent de 1×1 qui prévient le serveur à l'ouverture.",
      "Le back tourne en fonctions serverless sur Vercel, avec une base PostgreSQL sur Supabase. Un petit client Node envoie les e-mails suivis.",
    ],
    highlights: [
      "Distingue les statuts « envoyé » et « ouvert »",
      "Filtre les robots (antivirus, scanners) pour éviter les fausses ouvertures",
      "Tableau de bord protégé : pagination, type d'appareil, suppression",
    ],
    category: "Web",
    context: "Projet perso",
    status: "Terminé",
    tech: ["Node.js", "Vercel", "Supabase", "PostgreSQL", "JavaScript"],
    github: "https://github.com/zeryzez/mail-tracker",
    demo: "https://mail-follower.vercel.app",
  },
  {
    slug: "rust-converter",
    title: "Rust Batch Converter",
    year: 2025,
    summary: "Convertisseur d'images par lot, en ligne de commande ou dans le navigateur.",
    description: [
      "Un utilitaire en Rust pour convertir des images d'un format à l'autre. Le format de sortie est déduit de l'extension.",
      "Il se lance en ligne de commande pour un fichier, ou en mode serveur local avec une interface web pour traiter plusieurs fichiers d'un coup.",
    ],
    highlights: [
      "Glisser-déposer de plusieurs fichiers",
      "Téléchargement un par un ou en ZIP",
      "Mon premier projet en Rust",
    ],
    category: "Outil",
    context: "Projet perso",
    status: "Terminé",
    tech: ["Rust", "crate image", "HTML / JS"],
    github: "https://github.com/zeryzez/img-format-converter",
  },
  {
    slug: "old-dvd",
    title: "Old DVD",
    year: 2025,
    summary: "L'écran de veille DVD qui rebondit, avec un menu de magnétoscope rétro.",
    description: [
      "Un clin d'œil à l'écran de veille des vieux lecteurs DVD : le logo rebondit et change de couleur à chaque mur touché.",
      "Un menu façon magnétoscope, piloté au clavier, permet de régler la vitesse et d'afficher plusieurs logos à la fois.",
    ],
    category: "Web",
    context: "Projet perso",
    status: "Terminé",
    tech: ["JavaScript", "HTML / CSS", "SVG"],
    github: "https://github.com/zeryzez/old-dvd",
  },
  {
    slug: "portfolio",
    title: "Portfolio",
    year: 2026,
    summary: "Ce site, refait de zéro en Next.js et TypeScript.",
    description: [
      "La première version datait de 2024, en HTML, CSS et JavaScript. Celle-ci est refaite en Next.js et TypeScript, en export statique.",
      "Tout le contenu vient de deux fichiers de données typés : ajouter un projet ne demande aucune modification des composants.",
    ],
    highlights: ["Pages projets générées statiquement", "Thème sombre et clair mémorisé", "Accessible au clavier, SEO soigné"],
    category: "Web",
    context: "Projet perso",
    status: "En cours",
    tech: ["Next.js", "TypeScript", "CSS Modules"],
    github: "https://github.com/zeryzez/Mathys-BLONBOU.github.io",
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
