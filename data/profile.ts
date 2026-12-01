// Toutes les infos personnelles affichées sur le site.
// Modifie ce fichier pour mettre le portfolio à jour, sans toucher aux composants.

export type Entry = {
  period: string;
  title: string;
  org: string;
  kind?: string;
  details?: string;
  tech?: string[];
  /** Où ça s'est passé : la position de l'épingle sur le globe du parcours. */
  place?: Place;
};

export type Place = { label: string; lat: number; lon: number };

const places = {
  villejuif: { label: "Villejuif", lat: 48.789, lon: 2.363 },
  essonne: { label: "Essonne", lat: 48.683, lon: 2.235 },
  essey: { label: "Essey-lès-Nancy", lat: 48.707, lon: 6.223 },
  pointeAPitre: { label: "Pointe-à-Pitre", lat: 16.241, lon: -61.533 },
  nancy: { label: "Nancy", lat: 48.69, lon: 6.18 },
  france: { label: "France", lat: 46.6, lon: 2.4 },
  palaiseau: { label: "Palaiseau", lat: 48.714, lon: 2.245 },
} satisfies Record<string, Place>;

export type Service = {
  title: string;
  description: string;
  /** Une preuve réelle tirée du parcours, jamais inventée. */
  proof: string;
};

export const profile = {
  name: "Mathys Blonbou",
  firstName: "Mathys",
  role: "Développeur · élève ingénieur",
  // Ce que dit l'avatar dans sa bulle, une phrase à la fois.
  greeting: [
    "Salut, moi c'est Mathys !",
    "Je développe en Rust, et je crée des sites web pour les artisans de l'Essonne.",
    "En ce moment : cycle ingénieur à l'Efrei, avec la sécurité en ligne de mire.",
    "Un projet, un stage, une alternance ? Écris-moi, je suis en bas de la page.",
  ],
  city: "Nancy",
  email: "blonboumathys.contact@gmail.com",
  intro:
    "Diplômé du BUT Informatique de l'IUT Nancy-Charlemagne, je suis maintenant élève ingénieur à l'Efrei Paris. C'est le jeu vidéo qui m'a amené à l'informatique.",
  introMore:
    "Entre l'alternance, les stages et mes projets perso, j'aime construire des outils utiles, du front jusqu'à la base de données.",
  about:
    "Curieux et plutôt autodidacte, je me lance des défis perso sur LeetCode et je teste volontiers un nouveau langage sur un vrai projet, comme Rust, que j'utilise aussi bien en alternance que dans mes projets perso. Ce qui me fait avancer : comprendre comment les choses marchent. Et la sécurité, la direction que je veux donner à ma carrière.",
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
    { label: "Back", items: ["Rust", "Node.js", "PHP", "GraphQL", "Java"] },
    { label: "Données & outils", items: ["Oracle SQL / PL/SQL", "PostgreSQL / Supabase", "MySQL", "ETL", "Git", "Vercel"] },
  ],
  // Du plus récent au plus ancien.
  experience: [
    {
      period: "Depuis 2026",
      title: "Création et suivi de sites web",
      org: "En mon nom · Essonne",
      kind: "Freelance",
      details: "Sites vitrines pour les artisans et indépendants de l'Essonne, de la conception au suivi.",
      place: places.essonne,
    },
    {
      period: "Août 2025 – août 2026",
      title: "Développeur Rust en alternance",
      org: "Technocity · Essey-lès-Nancy",
      kind: "Alternance",
      place: places.essey,
      details:
        "Développement en Rust d'un proxy OCPP placé entre les bornes de recharge de véhicules électriques et leur supervision : il intercepte et injecte des trames pour répartir la puissance disponible entre les bornes selon leur utilisation. Participation aux modules logiciels d'un nouveau modèle de borne.",
    },
    {
      period: "Févr. – avr. 2025",
      title: "Stage développeur SQL",
      org: "SIKOA SA HLM de la Guadeloupe · Pointe-à-Pitre",
      kind: "Stage",
      place: places.pointeAPitre,
      details:
        "Conception de scripts SQL Oracle pour automatiser l'extraction, la transformation et l'export des données de communication de l'ERP IKOS. Tests en pré-production, documentation technique et présentation aux équipes.",
    },
    {
      period: "2022 – 2024",
      title: "Animateur BAFA",
      org: "UCPA, Cap Monde",
      kind: "Job saisonnier",
      details: "Encadrement de groupes de jeunes et conception de programmes d'activités.",
      place: places.france,
    },
  ] satisfies Entry[],
  education: [
    { period: "Depuis sept. 2026", title: "Cycle ingénieur", org: "Efrei Paris · Villejuif", place: places.villejuif },
    { period: "2023 – 2026", title: "BUT Informatique, diplômé", org: "IUT Nancy-Charlemagne", place: places.nancy },
    {
      period: "2022",
      title: "Bac général mention Assez Bien, spé. Maths et NSI",
      org: "Lycée Camille Claudel, Palaiseau",
      place: places.palaiseau,
    },
  ] satisfies Entry[],
  // Les services réellement proposés aux clients (activité en nom propre).
  services: [
    {
      title: "Sites vitrines",
      description:
        "Un site clair, rapide et facile à mettre à jour pour présenter votre activité et être contacté. Pour les artisans, commerces et indépendants.",
      proof: "Ce site : Next.js, export statique, accessible au clavier.",
    },
    {
      title: "Applications web sur mesure",
      description:
        "Outils internes, tableaux de bord, applications métier et API, construits autour de votre façon de travailler.",
      proof: "API REST et GraphQL, Vue.js, Node.js, Rust en alternance chez Technocity.",
    },
    {
      title: "Automatisation & données",
      description:
        "Scripts, extraction et migration de données, liaisons entre vos logiciels : moins de tâches répétitives, des données fiables.",
      proof: "Scripts SQL Oracle qui automatisent les exports d'un ERP, en stage chez SIKOA.",
    },
  ] satisfies Service[],
  interests: ["Jeux vidéo", "Musique", "Cinéma", "Football", "Cuisine", "Monter des PC"],
};

/** Le parcours complet pour le globe, du plus récent au plus ancien. */
export const journey: Entry[] = [
  profile.education[0],
  profile.experience[0],
  profile.experience[1],
  profile.experience[2],
  profile.education[1],
  profile.experience[3],
  profile.education[2],
];

export const siteUrl = "https://mathys-blonbou.netlify.app";
