import type { ContactPayload, Profile } from "./types";

const API_BASE = import.meta.env.VITE_API_BASE_URL ?? "/api";

const STATIC_PROFILE: Profile = {
  name: "Benjeddou Israa",
  location: "La Petite Ariana, Tunisie",
  email: "israa.benjeddou@sesame.com.tn",
  phone: "28089413",
  about: "Étudiante en 1re année du cycle d’ingénieur à l’Université Sesame et titulaire d’une licence en Business Computing de l’ITBS. Mes stages m’ont permis de travailler sur la Business Intelligence, l’intégration et l’analyse de données, ainsi que sur l’intelligence artificielle appliquée, de la détection d’anomalies au NLP.",
  skills: ["Power BI", "SQL", "MySQL", "Python", "Talend", "Data Analysis", "Machine Learning", "NLP", "React", "Flask", "MongoDB", "HTML", "CSS", "JavaScript", "Git"],
  experiences: [
    {
      title: "Stagiaire PFE – Business Intelligence & Intelligence Artificielle",
      organization: "GONSER GROUP (GTT Gonser Textile Treatment)",
      topic: "BI / IA · données industrielles",
      description: [
        "Développement d’une plateforme de Business Intelligence pour l’analyse de données industrielles.",
        "Conception d’un Data Warehouse sous MySQL et développement des processus ETL avec Talend Open Studio.",
        "Création de tableaux de bord décisionnels avec Power BI.",
        "Développement d’un module de détection d’anomalies basé sur le Machine Learning et d’un assistant intelligent intégré à la plateforme.",
      ],
      technologies: ["Python", "Talend", "MySQL", "Power BI", "React", "Flask", "MongoDB"],
    },
    {
      title: "Stagiaire BI & IA – Analyse de données médicales",
      organization: "Capmedis",
      topic: "Analyse de données médicales",
      period: "Février 2026 – Mai 2026",
      description: ["Analyse et traitement de données médicales afin d’extraire des informations utiles à l’aide à la décision.", "Développement de scripts Python pour le nettoyage, la transformation et l’analyse des données.", "Conception de tableaux de bord interactifs avec Power BI pour le suivi des indicateurs clés."],
      technologies: ["Python", "SQL", "Power BI"],
    },
    {
      title: "Stagiaire BI & Data Analytics",
      organization: "Focus Corporation",
      topic: "API REST · aide à la décision",
      period: "Juin 2025 – Août 2025",
      description: ["Développement d’API REST avec Flask pour assurer la communication entre les applications et les sources de données.", "Participation à la mise en place d’une solution décisionnelle basée sur la BI et la Data Analytics."],
      technologies: ["Python", "SQL", "Power BI", "Flask", "HTML", "CSS", "JavaScript", "Git"],
    },
    {
      title: "Stagiaire IA & Business Intelligence",
      organization: "Key Software",
      topic: "Intelligence artificielle & NLP",
      location: "Tunisie",
      arrangement: "Télétravail",
      period: "Juin 2024 – Août 2024",
      description: ["Développement et expérimentation de modèles de traitement automatique du langage naturel pour l’analyse de données textuelles.", "Prétraitement, nettoyage et analyse des données pour améliorer les informations exploitées par les modèles.", "Participation à la conception de solutions d’IA et de Machine Learning, puis tests et évaluation des modèles."],
      technologies: ["Python", "Machine Learning", "NLP", "Data Analysis", "Git"],
    },
  ],
  project: {
    title: "Plateforme de Business Intelligence & IA",
    organization: "GONSER GROUP",
    topic: "Analyse de données industrielles",
    description: ["Conception d’une plateforme pour analyser les données industrielles et soutenir la prise de décision.", "Modélisation d’un Data Warehouse sous MySQL et intégration des données avec des processus ETL Talend.", "Réalisation de tableaux de bord Power BI, d’un module de détection d’anomalies par Machine Learning et d’un assistant intelligent intégré."],
    technologies: ["Python", "Talend", "MySQL", "Power BI", "React", "Flask", "MongoDB"],
    label: "Projet de fin d’études",
  },
  education: [
    { title: "Cycle d’ingénieur – 1re année", institution: "Université Sesame", period: "2026 – Présent", description: "Première année du cycle d’ingénieur à l’Université Sesame." },
    { title: "Licence en Business Computing", institution: "IT Business School (ITBS)", description: "Projet de fin d’études : conception et développement d’une plateforme de Business Intelligence intégrant des modules d’Intelligence Artificielle." },
    { title: "Data Integration & ETL avec Talend", institution: "Edureka / Coursera", description: "Formation à l’intégration de données, aux processus ETL et à la conception de pipelines pour les environnements décisionnels." },
    { title: "Database Design", institution: "Certification / examen final", description: "Évaluation finale des connaissances en conception de bases de données." },
    { title: "Oracle Certified Foundations Associate", institution: "Certification Oracle", description: "Certification Oracle validant un socle de connaissances fondamentales sur les technologies Oracle." },
  ],
};

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    ...init,
    headers: {
      ...(init?.body ? { "Content-Type": "application/json" } : {}),
      ...init?.headers,
    },
  });
  const body = (await response.json()) as T & { error?: string };
  if (!response.ok) {
    throw new Error(body.error ?? "Une erreur est survenue. Veuillez réessayer.");
  }
  return body;
}

export async function getProfile(): Promise<Profile> {
  if (!import.meta.env.VITE_API_BASE_URL) {
    return STATIC_PROFILE;
  }
  try {
    return await request<Profile>("/profile");
  } catch {
    return STATIC_PROFILE;
  }
}

export async function sendContact(payload: ContactPayload): Promise<{ message: string }> {
  if (!import.meta.env.VITE_API_BASE_URL) {
    const subject = encodeURIComponent(`Portfolio - message de ${payload.name}`);
    const body = encodeURIComponent(`${payload.message}\n\nDe : ${payload.name}\nEmail : ${payload.email}`);
    window.location.href = `mailto:${STATIC_PROFILE.email}?subject=${subject}&body=${body}`;
    return { message: "Votre application e-mail va s’ouvrir pour envoyer le message." };
  }
  return request<{ message: string }>("/contact", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}
