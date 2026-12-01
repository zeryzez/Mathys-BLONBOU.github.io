// Toutes les infos personnelles affichées sur le site.
// Modifie ce fichier pour mettre le portfolio à jour, sans toucher aux composants.
// Les lignes marquées TODO attendent une info de Mathys.

export type Entry = {
  period: string;
  title: string;
  org: string;
  kind?: string;
  details?: string;
  tech?: string[];
};

export const profile = {
  name: "Mathys Blonbou",
  firstName: "Mathys",
  role: "Développeur · élève ingénieur",
  city: "Nancy",
  // TODO: préciser (école / spécialité dès qu'elle est choisie).
  status: "En cycle ingénieur",
  email: "mathys2004.b@gmail.com",
  intro:
    "Diplômé du BUT Informatique de l'IUT Nancy-Charlemagne, je poursuis aujourd'hui en cycle ingénieur. C'est le jeu vidéo qui m'a amené à l'informatique.",
  introMore:
    "Entre l'alternance, les stages et mes projets perso, j'aime construire des outils utiles, du front jusqu'à la base de données.",
  about:
    "Curieux et plutôt autodidacte, je me lance des défis perso sur LeetCode et je teste volontiers un nouveau langage sur un vrai projet, comme Rust pour mon convertisseur d'images. Je n'ai pas encore choisi ma spécialité d'ingénieur : c'est justement ce que les prochaines expériences doivent m'aider à trancher.",
  languages: [
    { name: "Français", code: "FR", level: "natif" },
    { name: "Anglais", code: "EN", level: "B2" },
  ],
  links: {
    github: "https://github.com/zeryzez",
    linkedin: "https://www.linkedin.com/in/mathys-blonbou-225a50257/",
    leetcode: "https://leetcode.com/u/zeryzez/",
    cv: "/cv.pdf",
  },
  stack: [
    { label: "Front", items: ["TypeScript", "Vue 3 / Pinia", "React / Next.js", "HTML / CSS"] },
    { label: "Back", items: ["Node.js", "PHP", "GraphQL", "Java", "Rust"] },
    { label: "Données & outils", items: ["SQL", "PostgreSQL / Supabase", "MySQL", "Oracle PL/SQL", "Git", "Vercel"] },
  ],
  // Du plus récent au plus ancien.
  experience: [
    // TODO: remplacer par l'alternance réelle (entreprise, dates, missions, technos).
    {
      period: "À préciser",
      title: "Développeur en alternance",
      org: "Entreprise à préciser",
      kind: "Alternance",
      details: "Missions à compléter.",
    },
    // TODO: remplacer par le(s) stage(s) réel(s).
    {
      period: "2025",
      title: "Stage développeur",
      org: "Entreprise à préciser",
      kind: "Stage",
      details: "Missions à compléter.",
    },
    {
      period: "2022 – 2024",
      title: "Animateur BAFA",
      org: "UCPA, Cap Monde",
      kind: "Job saisonnier",
      details: "Encadrement de groupes de jeunes et conception de programmes d'activités.",
    },
  ] satisfies Entry[],
  education: [
    // TODO: nom de l'école d'ingénieur et dates.
    { period: "2026 –", title: "Cycle ingénieur", org: "École à préciser" },
    { period: "2023 – 2026", title: "BUT Informatique, diplômé", org: "IUT Nancy-Charlemagne" },
    { period: "2022", title: "Bac général mention, spé. Maths et NSI", org: "Lycée Camille Claudel, Palaiseau" },
  ] satisfies Entry[],
  interests: ["Jeux vidéo", "Musique", "Cinéma", "Football", "Cuisine"],
};

export const siteUrl = "https://mathys-blonbou.netlify.app";
