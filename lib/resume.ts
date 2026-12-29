export type SocialLink = {
  label: string;
  href: string;
  icon: "github" | "linkedin" | "twitter" | "mail";
};

export type Experience = {
  company: string;
  role: string;
  location: string;
  start: string;
  end: string;
  highlights: string[];
};

export type Project = {
  name: string;
  description: string;
  tech: string[];
  href: string;
  repo?: string;
};

export type SkillGroup = {
  category: string;
  skills: string[];
};

export const navLinks = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
] as const;

export const profile = {
  name: "Ankit Singh",
  title: "Senior Software Engineer",
  tagline: "Java OCP Certified, Building reliable products at scale — from APIs to interfaces.",
  summary:
    "Software engineer with 8 years of experience shipping full-stack systems for B2B SaaS. I care about clear architecture, observability, and teams that ship with confidence. Previously led migrations to event-driven platforms and mentored engineers across frontend and backend.",
  yearsExperience: 8,
  location: "Hyderabad, IN · UTC+5:30",
  domains: ["B2B SaaS", "FinTech", "Developer tools"],
  email: "ankit12345singh@gmail.com",
  resumePdf: "/resume-placeholder.pdf",
  resumePdfReady: false,
};

export const stats = [
  { label: "Years experience", value: "8+" },
  { label: "Products shipped", value: "12" },
  { label: "Teams led", value: "2" },
] as const;

export const experiences: Experience[] = [
  {
    company: "Model N",
    role: "Senior Software Engineer",
    location: "Hyderabad, IN",
    start: "2022",
    end: "Present",
    highlights: [
      "Owned billing and entitlements microservices processing 2M+ events/day with 99.95% availability.",
      "Reduced p95 API latency by 40% via query tuning, caching, and async job pipelines.",
      "Established RFC process and on-call runbooks; mentored 4 engineers through promotion tracks.",
    ],
  },
  {
    company: "Oracle Financial Services Software",
    role: "Software Engineer",
    location: "Bengaluru, IN",
    start: "2021",
    end: "2022",
    highlights: [
      "Led React + TypeScript redesign of admin console used by 3k+ enterprise customers.",
      "Introduced contract tests and CI gates that cut production regressions by 35%.",
      "Built feature-flag rollout system integrated with LaunchDarkly-style targeting.",
    ],
  },
  {
    company: "Oracle",
    role: "Software Engineer",
    location: "Pune, IN",
    start: "2018",
    end: "2021",
    highlights: [
      "Developed REST and GraphQL APIs on Node.js and PostgreSQL for analytics dashboards.",
      "Implemented OAuth2 SSO and role-based access for multi-tenant workspaces.",
      "Collaborated with design on component library adopted across 5 product surfaces.",
    ],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    category: "Languages",
    skills: ["TypeScript", "JavaScript", "Python", "Go", "SQL"],
  },
  {
    category: "Frontend",
    skills: ["React", "Next.js", "Tailwind CSS", "Redux", "Web Vitals"],
  },
  {
    category: "Backend",
    skills: ["Node.js", "GraphQL", "PostgreSQL", "Redis", "Kafka"],
  },
  {
    category: "Cloud & DevOps",
    skills: ["AWS", "Docker", "Kubernetes", "Terraform", "GitHub Actions"],
  },
  {
    category: "Practices",
    skills: ["System design", "Observability", "Code review", "Agile", "Mentoring"],
  },
];

export const projects: Project[] = [
  {
    name: "Pulseboard",
    description:
      "Real-time SRE dashboard aggregating metrics, traces, and deployment health with customizable alert routing.",
    tech: ["Next.js", "gRPC", "Prometheus", "WebSockets"],
    href: "#",
    repo: "#",
  },
  {
    name: "LedgerSync",
    description:
      "Idempotent event processor for financial reconciliation with dead-letter queues and audit trails.",
    tech: ["Go", "Kafka", "PostgreSQL", "OpenTelemetry"],
    href: "#",
    repo: "#",
  },
  {
    name: "Forge UI",
    description:
      "Accessible component kit and documentation site powering internal product teams with Storybook-driven workflows.",
    tech: ["React", "TypeScript", "Storybook", "Vitest"],
    href: "#",
    repo: "#",
  },
];

export const socialLinks: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/aksingh-mn", icon: "github" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/ankitsinghinfo/", icon: "linkedin" },
  { label: "Email", href: "ankit12345singh@gmail.com", icon: "mail" },
];