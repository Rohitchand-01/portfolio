import p1 from "./assets/project-1.png";
import p2 from "./assets/project-2.png";
import p3 from "./assets/project-3.png";
import p4 from "./assets/project-4.png";
import p5 from "./assets/project-5.png";
import p6 from "./assets/project-6.png";

export const profile = {
  name: "Rohit Chand",
  role: "Software Engineer",
  location: "Delhi, India",
  email: "rohitchand.work@gmail.com",
  phone: "+91 9958896911",
  resume: "/Rohit-Chand-Resume.pdf",
  calendar: "https://cal.com/rohit-chand-6jpzv5/60-min-meeting",
  summary:
    "Software Engineer building scalable web applications and backend systems with React.js, Next.js, Node.js and modern databases. I design modular architectures, optimise performance, and handle real-time data workflows — from API design and system integration to reliable, production-ready features.",
  roles: [
    "Software Engineer",
    "Full-Stack Developer",
    "AI Benchmark Author",
    "Co-Founder @ Outlynk",
  ],
  socials: [
    { name: "GitHub", url: "https://github.com/Rohitchand-01", handle: "Rohitchand-01" },
    { name: "LinkedIn", url: "https://www.linkedin.com/in/rohitchand01/", handle: "rohitchand01" },
    { name: "X", url: "https://x.com/Rohit_Chand_001", handle: "Rohit_Chand_001" },
    { name: "Peerlist", url: "https://peerlist.io/rohitchand", handle: "rohitchand" },
  ],
};

export const stats = [
  { value: "90%+", label: "acceptance on Terminal-Bench and SWE-bench tasks" },
  { value: "6+", label: "AI labs and data platforms worked with" },
  { value: "2022", label: "writing AI evaluation tasks since" },
];

// Career stops plotted on the hero map, oldest first. x/y are positions in a 1000 x 700 map.
export const experiences = [
  {
    id: "outlynk",
    company: "Outlynk",
    role: "Co-Founder · Head of Product & Technology",
    period: "Apr 2025 — Present",
    type: "Full-time",
    current: true,
    stack: ["Product", "Architecture", "Docker", "Python", "Team Leadership"],
    points: [
      "Lead product direction and the technology roadmap, owning architecture decisions end to end",
      "Designed and developed scalable AI-powered backend systems, execution pipelines, and workflow orchestration services",
      "Built and managed Docker-based infrastructure for isolated, reproducible, and reliable system execution",
      "Integrated backend services and internal APIs to ensure stable, production-grade system communication",
    ],
  },
  {
    id: "airdawg",
    company: "AirDawg Labs",
    role: "Software Engineer",
    period: "May 2026 — Sep 2026",
    type: "Remote · Full-time",
    stack: ["Python", "Docker", "Node.js", "REST APIs", "AI Pipelines"],
    points: [
      "Designed and developed scalable AI-powered backend systems, execution pipelines, and workflow orchestration services",
      "Built and managed Docker-based infrastructure for isolated, reproducible, and reliable system execution",
      "Developed automated Python testing frameworks and optimised API-driven workflows for reliability and performance",
      "Integrated backend services and internal APIs to ensure stable, production-grade system communication",
    ],
  },
  {
    id: "xelron",
    company: "Xelron AI",
    role: "Software Engineer",
    period: "Feb 2026 — May 2026",
    type: "Remote · Full-time",
    stack: ["Python", "Docker", "Automation", "API Integration"],
    points: [
      "Engineered backend automation pipelines and AI workflow systems focused on scalability and execution reliability",
      "Managed containerised development environments with Docker for consistent deployment and efficient operations",
      "Built Python-based validation and testing utilities that cut manual effort and improved debugging efficiency",
      "Optimised backend processes and API integrations to improve execution speed and overall system stability",
    ],
  },
  {
    id: "codefeast",
    company: "CodeFeast",
    role: "Software Developer",
    period: "Dec 2025 — Feb 2026",
    type: "Remote · Intern",
    stack: ["React.js", "Next.js", "State Management", "REST APIs"],
    points: [
      "Developed scalable frontend applications and dashboard modules in React.js and Next.js with a reusable component architecture",
      "Built responsive, interactive interfaces with efficient state management and real-time data handling",
      "Optimised frontend performance through component-level improvements, memoisation, and efficient rendering",
      "Integrated REST APIs with structured error handling, loading states, and seamless interaction flows",
    ],
  },
  {
    id: "qriosx",
    company: "QriosX",
    role: "Frontend Developer",
    period: "Sep 2025 — Nov 2025",
    type: "Remote · Intern",
    stack: ["Next.js", "React.js", "Tailwind CSS", "Figma"],
    points: [
      "Developed the marketing landing page in Next.js, using SSR and optimised routing for better SEO and faster first load",
      "Built and maintained the core product dashboard in React.js with reusable components and a modular architecture",
      "Converted Figma designs into pixel-perfect, fully responsive interfaces with Tailwind CSS",
      "Integrated REST APIs with proper loading states, error handling, and efficient state management",
    ],
  },
  {
    id: "freelance",
    company: "Freelance AI Specialist",
    role: "AI Evaluation & Benchmark Engineering",
    period: "Apr 2022 — Present",
    type: "Contract · Remote",
    current: true,
    stack: ["Terminal-Bench", "SWE-bench", "LLM Evaluation", "Prompt Engineering"],
    points: [
      "Authored high-difficulty tasks for agentic coding benchmarks — Terminal-Bench 2.0, 3.0, 4.0 and SWE-bench — delivered in bulk with a 90%+ acceptance rate",
      "Delivered AI evaluation, LLM evaluation, prompt engineering and data annotation work for 6+ AI labs and data platforms",
      "Built expert STEM assessment corpora and business-analyst tasks for LLM training and benchmarking",
      "Wrote structured documentation and quality reviews for LLM refinement alongside cross-functional teams",
    ],
  },
];

export const clients = ["Anthropic", "Snorkel", "Alibaba", "Mercor", "Handshake", "Afterquery"];

export const benchmarks = [
  {
    id: "tbench",
    name: "Terminal-Bench",
    tagline: "AI agent benchmarking",
    versions: ["2.0", "3.0", "4.0"],
    command: "tb run --task build-pipeline --agent claude",
    points: [
      "Developed and evaluated challenging software engineering tasks that test LLM coding, debugging, reasoning and tool use",
      "Configured reproducible execution environments with Docker, Python, CLI tools and automated verification",
      "Assessed agent performance through benchmark runs, automated tests, result validation and failure-pattern analysis",
    ],
  },
  {
    id: "swebench",
    name: "SWE-bench",
    tagline: "Software engineering benchmarking",
    versions: ["Repo-level", "Bug-fix", "Regression"],
    command: "pytest tests/ --verify-patch agent.diff",
    points: [
      "Developed and evaluated real-world tasks testing bug fixing, code modification and repository-level problem solving",
      "Analysed complex GitHub repositories, triaged issues and configured reproducible environments with Python and Docker",
      "Validated agent-generated patches through test execution, coverage assessment, verification and regression testing",
    ],
  },
];

export const filters = [
  { name: "All", id: "all" },
  { name: "Full Stack", id: "fullstack" },
  { name: "Frontend", id: "frontend" },
  { name: "AI", id: "ai" },
];

export const projects = [
  {
    name: "LinkSaver",
    subtitle: "Resource Manager",
    image: p1,
    tags: ["fullstack"],
    link: "https://linksaver.in",
    featured: true,
    description:
      "A high-performance resource manager with nested folders, drag-and-drop organisation, treemap visualisation, notes, and Chrome extension support. Powered by React and Go.",
    tech: ["React", "Go", "Redux", "PostgreSQL", "Docker", "Bun", "JWT"],
  },
  {
    name: "Cognize",
    subtitle: "Lead Board",
    image: p2,
    tags: ["fullstack", "ai"],
    link: "https://cognize.live/",
    featured: true,
    description:
      "A lightweight lead-management tool with auto-summaries and lifecycle tagging to streamline sales processes, with scraper-integrated APIs and a drag-and-drop UI.",
    tech: ["Next.js", "TypeScript", "Zustand", "Go", "PostgreSQL", "AWS"],
  },
  {
    name: "CustomCV",
    subtitle: "Cover Letter Generator",
    image: p4,
    tags: ["ai", "fullstack"],
    link: "https://customcv.vercel.app/",
    description:
      "An AI-powered web app that generates personalised, job-specific cover letters from user profiles and job descriptions.",
    tech: ["TypeScript", "Node.js", "Express", "MongoDB", "Flask", "AWS"],
  },
  {
    name: "Picstone",
    subtitle: "Generative AI Storytelling",
    image: p3,
    tags: ["ai", "fullstack"],
    link: "https://picstone-generative-ai.vercel.app/",
    description:
      "Interactive storytelling platform built on image analysis. 9K+ users engaged, 80K+ views, ~4m42s average engagement. Top 5 in a Generative AI hackathon.",
    tech: ["React", "Flask", "MySQL", "Google Auto Tagging"],
  },
  {
    name: "Pixisphere",
    subtitle: "Photographer Discovery",
    image: p6,
    tags: ["frontend"],
    link: "https://pixisphere-drab.vercel.app/",
    description: "A creative image browsing and visualisation platform with fast filtering and responsive layouts.",
    tech: ["Next.js", "React", "Tailwind CSS"],
  },
  {
    name: "Gemini Clone",
    subtitle: "AI Chat Interface",
    image: p5,
    tags: ["ai", "frontend"],
    link: "https://gemini-clone-vert-ten.vercel.app/",
    description: "A chat interface with real-time streamed responses, conversation history and a responsive layout.",
    tech: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
];

export const skillGroups = [
  {
    id: "dev",
    name: "Software Development",
    skills: [
      "React.js", "Next.js", "JavaScript (ES6+)", "TypeScript", "Node.js", "Express.js", "REST APIs",
      "MongoDB", "PostgreSQL", "MySQL", "Prisma", "Zustand", "Redux", "Tailwind CSS", "SCSS",
      "Optimistic UI", "Data Structures & Algorithms", "Python", "Go",
    ],
  },
  {
    id: "ai",
    name: "AI & Evaluation",
    skills: [
      "LLM Evaluation", "Agentic Benchmarks", "Terminal-Bench", "SWE-bench", "Prompt Engineering",
      "Automated Verification", "Data Annotation", "Failure Analysis",
    ],
  },
  {
    id: "design",
    name: "Design-to-Code",
    skills: [
      "Figma Handoff", "Responsive Design", "Component Architecture", "UI/UX Implementation",
      "Performance Optimisation", "Pixel-Perfect Layouts",
    ],
  },
  {
    id: "tools",
    name: "Dev Tools & Deployment",
    skills: ["Git", "GitHub", "Docker", "Vercel", "Netlify", "Postman", "AWS EC2", "AWS EBS"],
  },
  {
    id: "arch",
    name: "Architecture & Practice",
    skills: ["Microservices (REST)", "API Integration", "Workflow Orchestration", "Agile", "Clean Code"],
  },
];

export const education = {
  school: "Indian Institute of Information Technology (IIIT), Sonepat",
  degree: "B.Tech in Computer Science",
  period: "Nov 2022 — Jun 2026",
};

export const highlights = [
  {
    title: "Tech Leadership & Execution",
    text: "Coordinated and led multiple technical clubs and events, managing cross-functional teams to drive participation and ship projects.",
  },
  {
    title: "Founder Mindset",
    text: "Co-founded Outlynk and run product and technology — from roadmap and architecture to shipping.",
  },
  {
    title: "Contract Engineering",
    text: "Delivered task-based engineering work as a contractual SDE at Xelron in a performance-driven environment.",
  },
];
