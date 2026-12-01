// Toutes les infos personnelles affichées sur le site.
// Modifie ce fichier pour mettre le portfolio à jour, sans toucher aux composants.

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
  email: "blonboumathys.contact@gmail.com",
  intro:
    "Diplômé du BUT Informatique de l'IUT Nancy-Charlemagne, je suis maintenant élève ingénieur à l'Efrei Paris. C'est le jeu vidéo qui m'a amené à l'informatique.",
  introMore:
    "Entre l'alternance, les stages et mes projets perso, j'aime construire des outils utiles, du front jusqu'à la base de données.",
  about:
    "Curieux et plutôt autodidacte, je me lance des défis perso sur LeetCode et je teste volontiers un nouveau langage sur un vrai projet, comme Rust, que j'utilise aussi bien en alternance que dans mes projets perso. Je n'ai pas encore choisi ma spécialité d'ingénieur : c'est justement ce que les prochaines expériences doivent m'aider à trancher.",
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
      period: "2025 – 2026",
      title: "Développeur Rust en alternance",
      org: "Technocity · Essey-lès-Nancy",
      kind: "Alternance",
      details:
        "Développement en Rust d'un proxy OCPP placé entre les bornes de recharge de véhicules électriques et leur supervision : il intercepte et injecte des trames pour répartir la puissance disponible entre les bornes selon leur utilisation. Participation aux modules logiciels d'un nouveau modèle de borne.",
    },
    {
      period: "Févr. – avr. 2025",
      title: "Stage développeur SQL",
      org: "SIKOA SA HLM · bailleur social, groupe Action Logement",
      kind: "Stage",
      details:
        "Conception de scripts SQL Oracle pour automatiser l'extraction, la transformation et l'export des données de communication de l'ERP IKOS. Tests en pré-production, documentation technique et présentation aux équipes.",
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
    { period: "2026 – aujourd'hui", title: "Cycle ingénieur", org: "Efrei Paris" },
    { period: "2023 – 2026", title: "BUT Informatique, diplômé", org: "IUT Nancy-Charlemagne" },
    { period: "2022", title: "Bac général mention, spé. Maths et NSI", org: "Lycée Camille Claudel, Palaiseau" },
  ] satisfies Entry[],
  interests: ["Jeux vidéo", "Musique", "Cinéma", "Football", "Cuisine"],
};

// Adresse publique du site, utilisée pour le SEO (sitemap, Open Graph).
// Sur Vercel, elle est fournie automatiquement au build (domaine de production,
// y compris un nom de domaine perso) ; en local, on retombe sur localhost.
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const siteUrl = vercelHost ? `https://${vercelHost}` : "http://localhost:3000";
