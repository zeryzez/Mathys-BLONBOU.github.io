// Liste des projets. Pour en ajouter un : copie un bloc, change le `slug`,
// et dépose l'image (.webp) et la vidéo (.mp4, optionnelle) dans public/projets/.
// L'ordre du tableau est l'ordre d'affichage.

export type Project = {
  slug: string;
  title: string;
  year: number;
  summary: string;
  description: string[];
  category: "Site web" | "Jeu vidéo" | "Application";
  context: "Projet de groupe" | "Projet perso" | "Projet IUT";
  status: "Terminé" | "En cours";
  tech: string[];
  image: string;
  video?: string;
  github?: string;
  demo?: string;
};

export const projects: Project[] = [
  {
    slug: "festival-nrv",
    title: "Festival Nancy Rock Vibration",
    year: 2024,
    summary: "Site d'un festival de musique fictif, avec comptes et rôles.",
    description: [
      "Site d'un festival de musique fictif à Nancy, réalisé en groupe : présentation du festival, programmation et fiches artistes.",
      "Les utilisateurs ont des rôles attribués par un compte administrateur. Selon son rôle, on peut créer ses propres événements.",
      "J'y ai caché un petit easter egg. Sauras-tu le trouver ?",
    ],
    category: "Site web",
    context: "Projet de groupe",
    status: "Terminé",
    tech: ["HTML", "CSS", "JavaScript"],
    image: "/projets/festival-nrv.webp",
    video: "/projets/festival-nrv.mp4",
    github: "https://github.com/Pegland64/SAE_Dev_Web_BLONBOU_CHAILAN_LOUNICI_HAUTION",
  },
  {
    slug: "zeldiablo",
    title: "Zeldiablo",
    year: 2024,
    summary: "RPG 2D en Java : donjons, clés et monstres aux IA variées.",
    description: [
      "Jeu vidéo de type RPG en 2D, développé en équipe. Le joueur explore un donjon pour trouver la clé qui ouvre la sortie de la salle.",
      "Il doit esquiver des monstres dotés d'intelligences différentes. Le jeu compte plusieurs niveaux, à terminer dans l'ordre.",
    ],
    category: "Jeu vidéo",
    context: "Projet de groupe",
    status: "Terminé",
    tech: ["Java", "JavaFX", "Maven"],
    image: "/projets/zeldiablo.webp",
    video: "/projets/zeldiablo.mp4",
    github: "https://github.com/Zyad-Kaouach/2024_Zeldiablo_e4929u_kaouach2u_som1u_babelsir1u",
  },
  {
    slug: "kenta",
    title: "Kenta",
    year: 2023,
    summary: "Le singe du mème Kenta suit ta souris des yeux.",
    description: [
      "Un site où le singe du mème Kenta suit ta souris du regard.",
      "Mon premier projet JavaScript, pour apprendre les bases du langage et la manipulation du DOM.",
    ],
    category: "Site web",
    context: "Projet perso",
    status: "Terminé",
    tech: ["HTML", "CSS", "JavaScript"],
    image: "/projets/kenta.webp",
    video: "/projets/kenta.mp4",
    github: "https://github.com/zeryzez/kenta-Monkey",
  },
  {
    slug: "portfolio",
    title: "Portfolio",
    year: 2026,
    summary: "Ce site, refait de zéro en Next.js et TypeScript.",
    description: [
      "La première version (2024) était en HTML, CSS et JavaScript, avec thème clair et sombre et fiches projets générées en JS.",
      "La version actuelle est refaite en Next.js et TypeScript, en export statique : pages projets dédiées, médias allégés (43 Mo à 2 Mo), accessibilité au clavier et référencement.",
    ],
    category: "Site web",
    context: "Projet perso",
    status: "En cours",
    tech: ["Next.js", "TypeScript", "CSS Modules"],
    image: "/projets/portfolio-2024.webp",
    video: "/projets/portfolio-2024.mp4",
    github: "https://github.com/zeryzez/Mathys-BLONBOU.github.io",
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
