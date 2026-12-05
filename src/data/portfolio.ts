import type {
  Certificate,
  Experience,
  Profile,
  Project,
  ProjectLink,
  SkillGroup,
} from "./types";

/**
 * All the content on the site lives in this file.
 * Edit the text here; the components only handle layout.
 */

export const navigation = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "journey", label: "Journey" },
  { id: "projects", label: "Projects" },
  { id: "certificate", label: "Certificate" },
] as const;

export const profile: Profile = {
  name: "Harshal Pande",
  role: "Full Stack Developer (MERN)",
  location: "Pune, India",
  experienceStart: "2022-12-01",
  contact: {
    email: "harshal619pande@gmail.com",
    linkedin: "https://www.linkedin.com/in/harshal-pande-9b70211b7/",
    github: "https://github.com/harshalPande1",
  },
  about: [
    "I'm a Full Stack Developer with {years} years of experience in the MERN stack, building scalable web applications with React.js, Next.js, Node.js, Express.js and MongoDB, including backend development for a multi-tenant enterprise CRM.",
    "I work with microservices architecture, Turborepo monorepos, REST APIs, Redis caching, RAG and AI-assisted development using Claude Code and MCP servers.",
    "I partner with clients and cross-functional teams to turn requirements into shipped features.",
  ],
  facts: [
    { label: "Based in", value: "Pune, India" },
    { label: "Currently", value: "Full Stack Developer at 4IBiz Techno-Solutions" },
    { label: "Experience", value: "{years} years with the MERN stack" },
    {
      label: "Education",
      value: "M.Sc. and B.Sc. in Computer Science, Zulal Bhilajirao Patil College, Dhule",
    },
  ],
};

/** The main stack, shown in the scrolling band under the name. */
export const marquee: string[] = [
  "React.js",
  "Next.js",
  "Node.js",
  "Express.js",
  "MongoDB",
  "Redis",
  "TypeScript",
  "Keycloak",
  "RAG",
  "MCP",
  "Docker",
  "AWS",
];

export const skillGroups: SkillGroup[] = [
  {
    name: "Frontend",
    items: [
      "React.js",
      "Next.js (SSR/SSG)",
      "Redux",
      "Redux-Promise",
      "JavaScript (ES6+)",
      "TypeScript",
      "HTML5",
      "CSS3",
    ],
  },
  {
    name: "Backend",
    items: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "Redis",
      "Socket.io",
      "JWT",
      "Keycloak (SSO)",
      "RBAC/ABAC authorization",
      "REST APIs",
    ],
  },
  {
    name: "Architecture",
    items: [
      "Microservices",
      "Turborepo",
      "Monorepo",
      "Multi-tenant systems",
      "Component architecture",
      "Caching strategy",
    ],
  },
  {
    name: "AI and dev tools",
    items: [
      "RAG",
      "Vector search",
      "MCP server (Model Context Protocol)",
      "Claude Code",
      "LLM / generative AI integration",
    ],
  },
  {
    name: "Tools and DevOps",
    items: ["Git", "GitHub", "CI/CD", "Docker", "AWS (EC2, Amplify, S3, SES)", "Postman"],
  },
  {
    name: "Ways of working",
    items: [
      "Agile/Scrum",
      "Sprint planning",
      "Requirements gathering",
      "Client demos",
      "Code refactoring",
      "Performance tuning",
    ],
  },
];

export const experience: Experience[] = [
  {
    role: "Full Stack Developer",
    company: "4IBiz Techno-Solutions Pvt. Ltd.",
    location: "Pune, India",
    start: { label: "Dec 2022", dateTime: "2022-12" },
    highlights: [
      "Collaborated with product, design and QA in an 8-person cross-functional Agile/Scrum team, contributing to sprint planning, daily stand-ups and retrospectives to ship React.js and Node.js features in 2-week sprints.",
      "Communicated directly with client stakeholders to gather requirements, demo features and align on business needs.",
      "Reduced UI-related defects by **40%** through refactoring and performance tuning of production React applications.",
      "Authored reusable component libraries with Redux-based centralized state management, and architected server-rendered Next.js pages on top of end-to-end REST APIs (Node.js/Express).",
      "Cut average query response time by **90%** (500ms to 50ms) by adding token-based authentication and a Redis caching layer; deployed on 4 AWS services (EC2, Amplify, S3, SES).",
    ],
    metric: {
      title: "Average query response time",
      unit: "ms",
      before: { label: "Before", value: 500 },
      after: { label: "After", value: 50 },
      note: "Token-based authentication plus a Redis caching layer.",
    },
    keyProject: { name: "VZBAL CRM Panel", href: "#projects" },
  },
];

export const project: Project = {
  name: "VZBAL CRM Panel",
  summary:
    "A multi-tenant enterprise CRM platform. I owned backend development for its core sales-pipeline modules, employee management and payment gateway integration, working closely with a team of 4 developers.",
  role: "Backend ownership",
  company: "4IBiz Techno-Solutions",
  stack: ["Node.js", "Express.js", "MongoDB", "Redis", "Keycloak", "RBAC/ABAC", "RAG", "MCP"],
  pipeline: {
    title: "Sales pipeline",
    stages: ["Prospects", "Leads", "Clients", "Billing"],
    note: "Plus employee management and payment gateway integration.",
  },
  workManagement: {
    title: "Work management",
    items: [
      { name: "Kanban board", detail: "Multi-tenant boards" },
      { name: "Timesheet tracking" },
      { name: "Leave management" },
      { name: "Real-time dashboard analytics", detail: "Powered by Redis" },
    ],
  },
  ai: {
    title: "AI features",
    items: [
      {
        name: "Story points and assignees",
        detail:
          "RAG on MongoDB Atlas Vector Search estimates story points and suggests assignees from the 5 most similar tasks.",
      },
      {
        name: "AI content generation",
        detail: "Built into 2 workflows: Kanban card details and automated email drafting.",
      },
      {
        name: "MCP server for Claude",
        detail: "4 tools that let Claude list boards, fetch tasks, and create or update tasks from research.",
      },
    ],
  },
  access: {
    title: "Access control",
    text: "Keycloak SSO secures the platform, with a dual-layer RBAC + ABAC authorization model for fine-grained, tenant-level access.",
  },
  data: {
    title: "Data",
    items: ["MongoDB", "Redis", "MongoDB Atlas Vector Search"],
  },
};

export const otherProjects: ProjectLink[] = [
  {
    name: "FirSeBooking",
    description:
      "Hotel and flight booking platform with a customer booking flow, corporate wallet and admin panel. Built solo; used by 100+ active users.",
    url: "https://www.livefsb.com/",
    linkLabel: "livefsb.com",
  },
  {
    name: "FSB Resale",
    description:
      "Marketplace for reselling unused hotel bookings below the original price, with SEO-friendly deal pages. Built solo.",
    url: "https://www.firsebooking.com/",
    linkLabel: "firsebooking.com",
  },
];

export const certificates: Certificate[] = [
  {
    title: "React (Basic)",
    issuer: "HackerRank",
    issued: { label: "Feb 2024", dateTime: "2024-02" },
    credentialId: "6e14554a300f",
    href: "https://www.hackerrank.com/certificates/6e14554a300f",
  },
];
