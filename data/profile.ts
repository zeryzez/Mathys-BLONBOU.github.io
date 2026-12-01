// Toutes les infos personnelles affichées sur le site.
// Modifie ce fichier pour mettre le portfolio à jour, sans toucher aux composants.

export const profile = {
  name: "Mathys Blonbou",
  firstName: "Mathys",
  role: "Développeur web & applications",
  city: "Nancy",
  // TODO: à confirmer (en poste, alternance, recherche d'emploi…).
  status: "Ouvert aux opportunités",
  email: "mathys2004.b@gmail.com",
  intro:
    "Je suis développeur, formé au BUT Informatique de l'IUT Nancy-Charlemagne. C'est le jeu vidéo qui m'a amené à l'informatique.",
  introMore:
    "Aujourd'hui j'aime construire des sites et des applis, apprendre de nouveaux langages et bosser en équipe sur des projets concrets.",
  about:
    "Curieux et plutôt autodidacte, je me lance des défis perso sur LeetCode et je passe d'un langage à l'autre sans souci. Les projets de groupe de l'IUT m'ont appris à découper un problème, à me répartir le travail et à livrer à temps.",
  languages: [
    { name: "Français", code: "FR", level: "natif" },
    { name: "Anglais", code: "EN", level: "B2" },
    { name: "Espagnol", code: "ES", level: "B1" },
  ],
  links: {
    github: "https://github.com/zeryzez",
    linkedin: "https://www.linkedin.com/in/mathys-blonbou-225a50257/",
    leetcode: "https://leetcode.com/u/zeryzez/",
    cv: "/cv.pdf",
  },
  stack: [
    { label: "Web", items: ["HTML / CSS", "JavaScript", "TypeScript", "React", "Next.js", "PHP"] },
    { label: "Applications", items: ["Java", "JavaFX", "Maven"] },
    { label: "Données", items: ["SQL", "MySQL", "Oracle PL/SQL", "JDBC / PDO"] },
  ],
  // Du plus récent au plus ancien.
  timeline: [
    // TODO: ajouter le stage de 2025 (entreprise, missions, technos).
    { period: "2023 – 2026", title: "BUT Informatique", place: "IUT Nancy-Charlemagne" },
    { period: "2022 – 2024", title: "Animateur BAFA", place: "UCPA, Cap Monde" },
    { period: "2022", title: "Bac général mention, spé. Maths et NSI", place: "Lycée Camille Claudel, Palaiseau" },
  ],
  interests: ["Jeux vidéo", "Musique", "Cinéma", "Football", "Cuisine"],
} as const;

export const siteUrl = "https://mathys-blonbou.netlify.app";
