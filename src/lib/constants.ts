import type { Capability, Project, ProcessStep, TechGroup } from "@/types";

/* ─── WhatsApp conversion links ─────────────────────────────────────────────── */
const WA_NUMBER = "917339559072"; // E.164 without +

const WA_PROJECT_MSG = encodeURIComponent(
  "Hi Nexora Labs! I'd like to discuss a project.\n\nProject type: \nBrief: \nTimeline: "
);

const WA_COLLAB_MSG = encodeURIComponent(
  "Hi Nexora Labs! I'd like to explore a collaboration.\n\nI'm a: Agency / Creator / Freelancer / Business\nCollaboration idea: "
);

export const WA_PROJECT_URL = `https://wa.me/${WA_NUMBER}?text=${WA_PROJECT_MSG}`;
export const WA_COLLAB_URL  = `https://wa.me/${WA_NUMBER}?text=${WA_COLLAB_MSG}`;

export const NAV_ITEMS = [
  { label: "Work",         href: "#work" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Process",      href: "#process" },
  { label: "About",        href: "#about" },
];

export const CAPABILITIES: Capability[] = [
  {
    id: "web",
    index: "01",
    label: "Web",
    description: "Full-stack web applications built to scale.",
    details:
      "We architect and ship production web applications — from complex SPAs to server-rendered platforms. Every layer is engineered with care.",
    technologies: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL"],
    color: "#051630",
  },
  {
    id: "apps",
    index: "02",
    label: "Apps",
    description: "Native and cross-platform mobile experiences.",
    details:
      "Mobile products that feel native on every platform. We build Flutter applications with deep backend integration and real enterprise-grade reliability.",
    technologies: ["Flutter", "Dart", "REST", "SOAP", "Firebase"],
    color: "#051630",
  },
  {
    id: "saas",
    index: "03",
    label: "SaaS",
    description: "Multi-tenant platforms engineered from the ground up.",
    details:
      "We design and build SaaS products with proper multi-tenancy, billing integrations, role systems, and cloud-native deployments built in from day one.",
    technologies: ["Next.js", "FastAPI", "PostgreSQL", "Stripe", "Redis"],
    color: "#051630",
  },
  {
    id: "agentic-ai",
    index: "04",
    label: "Agentic AI",
    description: "Systems that reason, plan, and act autonomously.",
    details:
      "We build practical agentic AI systems — not chatbots. LLM orchestration, RAG pipelines, knowledge graphs, MCP integrations, and multi-step task agents.",
    technologies: ["LangGraph", "FastAPI", "RAG", "MCP", "LLMs"],
    color: "#051630",
  },
  {
    id: "automation",
    index: "05",
    label: "Automation",
    description: "Eliminate manual work with intelligent pipelines.",
    details:
      "From workflow automation to intelligent data pipelines, we build systems that handle repetitive processes without human intervention.",
    technologies: ["Python", "FastAPI", "Celery", "Redis", "Webhooks"],
    color: "#051630",
  },
  {
    id: "cloud-devops",
    index: "06",
    label: "Cloud & DevOps",
    description: "Infrastructure that ships fast and scales reliably.",
    details:
      "We set up cloud-native infrastructure with Docker, CI/CD pipelines, managed databases, reverse proxies, and monitoring — so products are production-ready.",
    technologies: ["Docker", "AWS", "Nginx", "GitHub Actions", "Cloudflare"],
    color: "#051630",
  },
];

export const PROJECTS: Project[] = [
  {
    id: "svaraa-jewels",
    name: "Svaraa Jewels",
    category: "E-Commerce Platform",
    description:
      "A production-grade jewellery e-commerce platform built with Laravel, containerised with Docker, served behind Nginx, with Redis caching and cloud deployment.",
    technologies: ["Laravel", "Docker", "Nginx", "MySQL", "Redis"],
    slug: "svaraa-jewels",
    // Private repository — no public GitHub link
  },
  {
    id: "icore-ess",
    name: "iCore ESS",
    category: "Enterprise Mobile App",
    description:
      "Enterprise Employee Self-Service mobile app built with Flutter. GPS attendance, leave management, payroll inspection, and a unified request centre — architecturally prepared for SOAP/XML backend integration.",
    technologies: ["Flutter", "Dart", "Riverpod", "Firebase", "SOAP/XML"],
    slug: "icore-ess",
    githubUrl: "https://github.com/Aravindan-001/icore-ess",
  },
  {
    id: "nora",
    name: "NORA",
    category: "Agentic AI System",
    description:
      "An agentic AI system powered by FastAPI, PostgreSQL, a knowledge graph, and RAG. NORA reasons over structured and unstructured data to perform multi-step tasks.",
    technologies: ["FastAPI", "PostgreSQL", "Knowledge Graph", "RAG", "LangGraph"],
    slug: "nora",
    // Private repository — no public GitHub link
  },
  {
    id: "perceptioniq",
    name: "PerceptionIQ",
    category: "AI Intelligence Platform",
    description:
      "AI-powered review intelligence platform that performs sentiment analysis, emotion classification, and toxicity detection across product and service reviews.",
    technologies: ["Python", "FastAPI", "NLP", "Sentiment Analysis", "AI"],
    slug: "perceptioniq",
    // Private repository — no public GitHub link
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    index: "01",
    title: "Discover",
    description:
      "We start by understanding the problem at its root — the users, the system constraints, and what actually needs to be built.",
  },
  {
    index: "02",
    title: "Architect",
    description:
      "We design the system before writing a line of code. Data models, API contracts, service boundaries, and infrastructure decisions made upfront.",
  },
  {
    index: "03",
    title: "Engineer",
    description:
      "We build with production in mind. Clean code, typed interfaces, proper error handling, and features that actually work end-to-end.",
  },
  {
    index: "04",
    title: "Integrate",
    description:
      "We connect your product to the outside world — third-party APIs, payment systems, data pipelines, AI models, and legacy services.",
  },
  {
    index: "05",
    title: "Deploy",
    description:
      "We containerize, configure cloud infrastructure, set up CI/CD, and put the product into production with monitoring and rollback capability.",
  },
  {
    index: "06",
    title: "Evolve",
    description:
      "Products don't stop at launch. We monitor, improve, and iterate based on real usage — scaling the system as the product grows.",
  },
];

export const TECH_GROUPS: TechGroup[] = [
  {
    label: "Frontend",
    items: ["Next.js", "React", "Flutter", "TypeScript", "Tailwind CSS"],
  },
  {
    label: "Backend",
    items: ["FastAPI", "Node.js", "Laravel", "Python", "REST / GraphQL"],
  },
  {
    label: "Data",
    items: ["PostgreSQL", "MongoDB", "Redis", "MySQL", "Knowledge Graphs"],
  },
  {
    label: "AI",
    items: ["LLMs", "RAG", "LangGraph", "MCP", "Embeddings"],
  },
  {
    label: "Infrastructure",
    items: ["Docker", "AWS", "Nginx", "Cloudflare", "GitHub Actions"],
  },
];
