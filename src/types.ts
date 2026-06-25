export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  longDescription: string;
  techStack: string[];
  category: "all" | "development" | "uiux";
  image: string;
  demoUrl: string;
  githubUrl: string;
  figmaUrl: string;
  featured: boolean;
  metrics?: string[];
}

export interface Skill {
  name: string;
  category: "frontend" | "design" | "tools" | "database" | "";
  iconName: string; // Used to dynamic map Lucide icons
  color: string; // CSS custom glow hover color
}

export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
  features: string[];
  gradient: string;
  color: string;
}

export interface TimelineStep {
  number: string;
  period: string;
  company: string;
  role: string;
  description: string;
  iconName: string;
  details: string[];
}

export interface Icons {
  width?: number;
  height?: number;
  fill: string;
}
