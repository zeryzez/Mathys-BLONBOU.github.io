// Les projets du site. L'ordre du tableau est l'ordre d'affichage.
//
// `placement` décide où un projet apparaît :
//   - "featured" : mis en avant sur l'accueil, avec sa propre page /projets/<slug>/ ;
//   - "other"    : une ligne compacte dans « Autres travaux » (page dédiée seulement si `page: true`) ;
//   - "archive"  : gardé ici pour plus tard, mais ni affiché ni publié.
// Image (.webp) et vidéo (.mp4) sont optionnelles : dépose-les dans public/projets/.

export type CaseSection = { title: string; body: string[] };

export type Project = {
  slug: string;
  title: string;
  year?: number | string;
  summary: string;
  description: string[];
  /** Étude de cas découpée en parties (Contexte, Problème…). Remplace `description` sur la page projet. */
  sections?: CaseSection[];
  highlights?: string[];
  category: "Web" | "Outil" | "Jeu vidéo" | "Application" | "Sécurité" | "Compétition";
  context?: "Projet perso" | "Projet d'école" | "Alternance" | "Stage";
  status?: "Terminé" | "En cours";
  tech: string[];
  placement: "featured" | "other" | "archive";
  page?: boolean;
  /** Le projet a un schéma de principe dessiné (voir components/OcppDiagram.tsx). */
  diagram?: "ocpp";
  image?: string;
  video?: string;
  github?: string;
  demo?: string;
};

export const projects: Project[] = [
  {
    slug: "proxy-ocpp",
    title: "Proxy OCPP de répartition de puissance",
    year: "2025 – 2026",
    summary:
      "Un proxy en Rust entre des bornes de recharge et leur supervision, qui répartit la puissance disponible entre les bornes.",
    description: [
      "Projet mené pendant mon alternance chez Technocity, qui développe des bornes de recharge pour véhicules électriques et des solutions de gestion de stationnement.",
      "Le logiciel est un proxy pour le protocole OCPP, placé entre les bornes et leur supervision. Il intercepte et injecte des trames pour piloter en direct la puissance délivrée par chaque borne, selon leur utilisation et la puissance disponible en amont.",
    ],
    sections: [
      {
        title: "Contexte",
        body: [
          "Technocity, à Essey-lès-Nancy, développe des bornes de recharge pour véhicules électriques et des solutions de gestion de stationnement. J'y ai été apprenti développeur système et réseau d'août 2025 à août 2026.",
          "Les bornes et leur supervision (le logiciel qui les pilote à distance) dialoguent avec OCPP, le protocole standard de la recharge : chaque échange est une trame, un message qui part de la borne ou de la supervision.",
        ],
      },
      {
        title: "Le problème",
        body: [
          "Plusieurs bornes partagent la même puissance disponible en amont. Si chacune délivre le maximum sans tenir compte des autres, l'installation ne suit pas ; si on bride tout le monde de la même façon, on gaspille la puissance des bornes qui ne chargent pas.",
        ],
      },
      {
        title: "Ce que j'ai fait",
        body: [
          "J'ai développé en Rust un proxy qui s'insère entre les bornes et la supervision. Il laisse passer le dialogue normal, mais il intercepte et injecte des trames OCPP pour ajuster en direct la puissance délivrée par chaque borne, selon leur utilisation et la puissance disponible.",
          "Le proxy voit passer tout le trafic des bornes : il doit tenir un gros volume de trames et sécuriser les communications entre les systèmes. J'ai mis en place des tests unitaires et une intégration continue pour garantir sa stabilité.",
          "En parallèle, j'ai participé aux modules logiciels d'un nouveau modèle de borne.",
        ],
      },
    ],
    highlights: [
      "Interception et injection de trames OCPP",
      "Répartition dynamique de la puissance disponible",
      "Gros volume de trames, communications sécurisées",
      "Tests unitaires et intégration continue",
    ],
    category: "Application",
    context: "Alternance",
    status: "Terminé",
    tech: ["Rust", "OCPP", "CI"],
    placement: "featured",
    page: true,
    diagram: "ocpp",
  },
  // TODO: ajouter un lien (repo, article) et quelques détails quand ils seront prêts.
  {
    slug: "reverse-engineering",
    title: "Étude de cas en reverse engineering",
    summary: "Analyse de binaires et de protocoles réseau avec Ghidra et Wireshark.",
    description: [
      "Étude des mécanismes d'obfuscation et de la communication client-serveur, à partir des binaires et du trafic réseau.",
    ],
    category: "Sécurité",
    tech: ["Ghidra", "Wireshark"],
    placement: "other",
  },
  // TODO: nommer les hackathons et ce qui a été construit à chaque fois.
  {
    slug: "hackathons",
    title: "Hackathons et compétitions",
    summary: "Des prototypes fonctionnels construits en 48 heures, sous une contrainte de temps extrême.",
    description: [],
    category: "Compétition",
    tech: [],
    placement: "other",
  },

  // ---------- Archives : non affichés, gardés pour plus tard ----------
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
    placement: "archive",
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
    highlights: ["Glisser-déposer de plusieurs fichiers", "Téléchargement un par un ou en ZIP", "Mon premier projet en Rust"],
    category: "Outil",
    context: "Projet perso",
    status: "Terminé",
    tech: ["Rust", "crate image", "HTML / JS"],
    placement: "archive",
    github: "https://github.com/zeryzez/img-format-converter",
  },
  // TODO: compléter Fwitter League (rôle de Mathys, fonctionnalités, lien public).
  {
    slug: "fwitter-league",
    title: "Fwitter League",
    year: 2026,
    summary: "Le site de nos tournois League of Legends entre amis.",
    description: ["Un site pour organiser les tournois League of Legends que nous montons entre amis, développé à plusieurs."],
    category: "Web",
    context: "Projet perso",
    status: "En cours",
    tech: ["TypeScript"],
    placement: "archive",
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
    placement: "archive",
    github: "https://github.com/zeryzez/Mathys-BLONBOU.github.io",
  },
];

/** Projets qui ont leur propre page /projets/<slug>/. */
export const projectPages = projects.filter((p) => p.placement !== "archive" && p.page);
export const featuredProjects = projects.filter((p) => p.placement === "featured");
export const otherProjects = projects.filter((p) => p.placement === "other");

export function getProject(slug: string) {
  return projectPages.find((p) => p.slug === slug);
}
