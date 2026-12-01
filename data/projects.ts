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

export const projects: Project[] = [
  {
    slug: "proxy-ocpp",
    title: "Proxy OCPP de répartition de puissance",
    year: 2026,
    summary: "Répartir la puissance entre des bornes de recharge pour véhicules électriques, en Rust.",
    description: [
      "Projet mené pendant mon alternance chez Technocity, qui développe des bornes de recharge pour véhicules électriques et des solutions de gestion de stationnement.",
      "Le logiciel est un proxy pour le protocole OCPP, placé entre les bornes et leur supervision. Il intercepte et injecte des trames pour piloter en direct la puissance délivrée par chaque borne, selon leur utilisation et la puissance disponible en amont.",
    ],
    highlights: [
      "Protocole OCPP entre bornes et supervision",
      "Répartition dynamique de la puissance disponible",
      "Développé en Rust",
    ],
    category: "Application",
    context: "Alternance",
    status: "Terminé",
    tech: ["Rust", "OCPP"],
  },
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
  // TODO: compléter Fwitter League (rôle de Mathys, fonctionnalités, lien public).
  {
    slug: "fwitter-league",
    title: "Fwitter League",
    year: 2026,
    summary: "Le site de nos tournois League of Legends entre amis.",
    description: [
      "Un site pour organiser les tournois League of Legends que nous montons entre amis, développé à plusieurs.",
    ],
    category: "Web",
    context: "Projet perso",
    status: "En cours",
    tech: ["TypeScript"],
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
