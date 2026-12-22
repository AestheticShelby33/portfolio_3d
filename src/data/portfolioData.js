export const PROFILE = {
  name: 'Alton Kumar Das',
  handle: 'ALTON_OS',
  version: 'v2.6',
  role: 'Software Development Engineer',
  location: 'Bengaluru, India',
  experienceSummary: '~1.8 yrs experience',
  tagline: 'Engineering distributed backends, AI-powered workflows, and interfaces that feel alive.',
  bio: [
    "I'm a Software Development Engineer at GlobalLogic who builds resilient microservices, event-driven data pipelines, and practical AI tooling.",
    'From Agentic RAG workflows powered by vector and graph databases to full-stack React, Angular, and Spring Boot systems, I love turning complex engineering problems into fast, reliable products.',
  ],
  email: 'altonmartin3333@gmail.com',
  resumeUrl: '/AltonKumarDas-Resume.pdf',
  resumeFileName: 'AltonKumarDas-Resume.pdf',
  socials: [
    { label: 'GitHub', short: 'GH', url: 'https://github.com/AestheticShelby33' },
    { label: 'LinkedIn', short: 'IN', url: 'https://www.linkedin.com/in/alton-kumar-das/' },
    { label: 'LeetCode', short: 'LC', url: 'https://leetcode.com/u/MegaTron33/' },
    { label: 'GeeksforGeeks', short: 'GFG', url: 'https://www.geeksforgeeks.org/profile/altonmartin3333' },
  ],
};

export const EXPERIENCE = [
  {
    id: 'gl-sde',
    company: 'GlobalLogic',
    role: 'Software Development Engineer',
    period: 'Oct 2025 — Present',
    location: 'Bengaluru, India',
    status: 'ACTIVE',
    accent: '#00f5d4',
    highlights: [
      'Developed an Agentic Retrieval-Augmented Generation (RAG) workflow using vector and graph databases to ingest ticket numbers and generate semantic codebase solutions with an 80–85% confidence score.',
      'Resolved legacy backend support issues using Java and Progress 4GL while delivering frontend enhancements using Angular and TypeScript.',
    ],
    tags: ['Agentic RAG', 'Vector DB', 'Graph DB', 'Java', 'Progress 4GL', 'Angular', 'TypeScript'],
  },
  {
    id: 'gl-intern',
    company: 'GlobalLogic',
    role: 'Software Development Intern',
    period: 'Mar 2025 — Oct 2025',
    location: 'Bengaluru, India',
    status: 'COMPLETED',
    accent: '#ff2e93',
    highlights: [
      'Delivered 15+ production features and resolved 20+ defects in a large-scale enterprise application within an Agile development environment.',
      'Developed reusable and responsive UI components, improving code reusability and accelerating feature delivery across multiple product modules.',
      'Built a production-ready Figma-to-React CLI tool during an internal hackathon to automate UI component generation and boost developer productivity.',
    ],
    tags: ['React', 'TypeScript', 'UI Systems', 'CLI Tooling', 'Agile'],
  },
];

export const EDUCATION = {
  school: 'National Institute of Technology, Silchar',
  degree: 'B.Tech in Electrical Engineering',
  period: 'July 2021 — June 2025',
  location: 'Silchar, Assam',
  metric: 'CGPA: 7.26',
};

export const PROJECTS = [
  {
    id: 'volt',
    slot: 'CARTRIDGE_01',
    shortName: 'VOLT',
    category: 'MICROSERVICES // KAFKA',
    title: 'Volt — Your Home Energy Tracker',
    tagline: 'Event-driven microservices platform for real-time household power monitoring & alerting.',
    description:
      'A microservices-based energy monitoring platform that collects and processes household electricity readings, enabling per-device usage tracking, aggregation, and threshold-based alerts for abnormal power consumption.',
    highlights: [
      'Implemented an event-driven pipeline using Apache Kafka to asynchronously ingest energy readings, persist time-series metrics in InfluxDB, and trigger downstream alerting across independently deployable services.',
      'Secured services with OAuth2 & Keycloak behind Spring Cloud Gateway, added fault tolerance via Resilience4j, and instrumented observability with Prometheus & Grafana.',
      'Containerized the entire stack with Docker & Docker Compose for reproducible local and deployment environments.',
    ],
    tech: [
      'Java 21',
      'Spring Boot',
      'Spring Cloud',
      'Apache Kafka',
      'MySQL',
      'InfluxDB',
      'Keycloak',
      'OAuth2',
      'Resilience4j',
      'Prometheus',
      'Grafana',
      'Docker',
    ],
    repoUrl: 'https://github.com/AestheticShelby33/Volt',
    liveUrl: null,
    accent: '#00f5d4',
    accentSoft: 'rgba(0, 245, 212, 0.14)',
    crtLines: [
      '> MOUNT VOLT.SYS',
      'STACK: JAVA21 / KAFKA',
      'DB: MYSQL + INFLUXDB',
      'OBS: PROM + GRAFANA',
      'STATUS: [ONLINE]',
    ],
  },
  {
    id: 'reactifi',
    slot: 'CARTRIDGE_02',
    shortName: 'REACTIFI',
    category: 'AI_CLI // CODEGEN',
    title: 'ReactiFI.ai',
    tagline: 'AI-powered CLI that turns Figma designs into production-ready React components.',
    description:
      'An AI-powered command-line tool that parses Figma design hierarchies and generates clean, reusable React components using multiple Large Language Model APIs.',
    highlights: [
      'Designed a modular pipeline for design hierarchy parsing, component generation, and reusable code output to improve consistency across generated frontends.',
      'Integrated OpenAI, Claude, and Figma APIs to automate UI scaffolding and dramatically cut manual frontend effort.',
      'Supports both Material UI and Tailwind CSS output so generated components fit seamlessly into diverse stacks.',
    ],
    tech: ['JavaScript', 'Node.js', 'OpenAI API', 'Claude API', 'Figma API', 'Tailwind CSS', 'Material UI'],
    repoUrl: 'https://github.com/AestheticShelby33/Figma-to-react-main',
    liveUrl: null,
    accent: '#ff2e93',
    accentSoft: 'rgba(255, 46, 147, 0.14)',
    crtLines: [
      '> EXEC REACTIFI.CLI',
      'INPUT: FIGMA DESIGN',
      'LLM: OPENAI + CLAUDE',
      'OUT: MUI / TAILWIND',
      'STATUS: [READY]',
    ],
  },
  {
    id: 'essentials',
    slot: 'CARTRIDGE_03',
    shortName: 'ESSENTIALS',
    category: 'FULLSTACK // AI_SAAS',
    title: 'EssentialsAI',
    tagline: 'All-in-one AI productivity suite for writing, image editing, resume reviews & community.',
    description:
      'A full-stack web application that brings AI content generation, image creation/editing, PDF resume feedback, and community sharing together inside a fast, authenticated workspace.',
    highlights: [
      'AI Content Studio: generates full-length articles with selectable length and creative blog titles based on keywords and categories.',
      'AI Image Lab: creates styled images from prompts, removes backgrounds automatically, and erases unwanted objects in one click.',
      'Resume Reviewer & Community Feed: parses uploaded PDF resumes for instant AI feedback, with Clerk authentication, personal dashboard, and likeable community creations.',
    ],
    tech: [
      'React',
      'Vite',
      'Tailwind CSS',
      'Node.js',
      'Express',
      'OpenAI SDK',
      'Gemini AI',
      'Neon Postgres',
      'Clerk',
      'Cloudinary',
    ],
    repoUrl: 'https://github.com/AestheticShelby33/EssentialsAI',
    liveUrl: 'https://essentials-ai.vercel.app/',
    accent: '#ffb703',
    accentSoft: 'rgba(255, 183, 3, 0.14)',
    crtLines: [
      '> BOOT ESSENTIALS.AI',
      'SUITE: WRITE / IMG',
      'AI: OPENAI + GEMINI',
      'DB: NEON + CLERK',
      'LIVE: VERCEL [200 OK]',
    ],
  },
];

export const SKILL_GROUPS = [
  {
    title: 'Languages',
    accent: '#00f5d4',
    items: ['Java', 'Python', 'SQL', 'TypeScript', 'JavaScript', 'C++'],
  },
  {
    title: 'Backend & Distributed',
    accent: '#ff2e93',
    items: ['Spring Boot', 'Spring Security', 'Spring Data JPA', 'Hibernate', 'REST APIs', 'Node.js', 'Express.js', 'Redis', 'Apache Kafka'],
  },
  {
    title: 'Frontend',
    accent: '#ffb703',
    items: ['React', 'Angular', 'Tailwind CSS', 'Material UI', 'Vite'],
  },
  {
    title: 'Databases & Cloud',
    accent: '#00bbf9',
    items: ['PostgreSQL', 'MySQL', 'InfluxDB', 'MongoDB', 'AWS', 'Neon'],
  },
  {
    title: 'DevOps & Tools',
    accent: '#9b5de5',
    items: ['Git', 'GitHub Actions', 'Docker', 'Docker Compose', 'Postman', 'Swagger / OpenAPI', 'Prometheus', 'Grafana'],
  },
  {
    title: 'AI & GenAI',
    accent: '#00f5d4',
    items: ['Agentic RAG', 'Vector Databases', 'Graph Databases', 'OpenAI API', 'Claude API', 'Gemini AI'],
  },
];

export const CERTIFICATION = {
  title: 'AWS Certified Solutions Architect — Associate',
  issuer: 'Amazon Web Services (AWS)',
  year: '2026',
  badgeUrl: 'https://www.credly.com/badges/fce8b923-ac1a-4c65-bf5f-d3a2307b85be',
};
