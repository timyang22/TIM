
export interface Skill {
  name: string;
  category: 'Technical' | 'Soft' | 'Tools';
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  description: string[];
}

export interface Education {
  degree: string;
  school: string;
  period: string;
  status: string;
}

export interface ProfileData {
  name: string;
  email: string;
  phone: string;
  address: string;
  objective: string;
  skills: Skill[];
  experiences: Experience[];
  education: Education[];
}
