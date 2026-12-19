export interface Experience {
  organization?: string;
  title?: string;
  topic?: string;
  location?: string;
  period?: string;
  arrangement?: string;
  description?: string[];
  technologies?: string[];
}

export interface EducationItem {
  title: string;
  institution: string;
  period?: string;
  description?: string;
}

export interface Profile {
  name: string;
  location: string;
  email: string;
  phone: string;
  about: string;
  skills: string[];
  experiences: Experience[];
  project: {
    title: string;
    organization: string;
    topic: string;
    description: string[];
    technologies: string[];
    label: string;
  };
  education: EducationItem[];
}

export interface ContactPayload {
  name: string;
  email: string;
  message: string;
}
