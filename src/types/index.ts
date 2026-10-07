// ─── Shared types across Nexora website ─────────────────────────────────────

export interface NavItem {
  label: string;
  href: string;
}

export interface Capability {
  id: string;
  index: string;
  label: string;
  description: string;
  details: string;
  technologies: string[];
  color: string; // subtle accent per capability
}

export interface Project {
  id: string;
  name: string;
  category: string;
  description: string;
  technologies: string[];
  slug: string;
  githubUrl?: string; // only present when a real public repo exists
}

export interface ProcessStep {
  index: string;
  title: string;
  description: string;
}

export interface AgentNode {
  id: string;
  label: string;
  description: string;
  type: "core" | "tool" | "data" | "io";
  position: { x: number; y: number };
}

export interface TechGroup {
  label: string;
  items: string[];
}
