// Single source of truth for the site's content — mirrors the CV
// (public/Utsab-Gautam-CV.pdf, generated from cv/cv.html).

export const CV_URL = "/Utsab-Gautam-CV.pdf";
export const CV_FILENAME = "Utsab-Gautam-CV.pdf";

export const profile = {
  name: "Utsab Gautam",
  role: "Full Stack Developer",
  title: "Computer Engineer",
  location: "Kathmandu, Nepal",
  summary:
    "Full Stack Developer with hands-on experience building production-level systems using MERN and Next.js. Worked on SMS, e-commerce, POS, and ERP platforms with a strong focus on backend APIs, databases, QA, and scalable frontend applications.",
  phone: "+977 9864410250",
  email: "utsabgautam47@gmail.com",
  linkedin: "https://www.linkedin.com/in/utsab-gautam/",
  github: "https://github.com/Abi2947",
  website: "https://utsabgautam.com.np",
};

export const skills: { group: string; items: string[] }[] = [
  { group: "languages", items: ["JavaScript", "TypeScript", "Python", "C", "C++"] },
  {
    group: "frontend",
    items: ["React", "Next.js", "Tailwind CSS", "shadcn/ui", "TanStack Query", "Zustand", "React Hook Form", "Zod"],
  },
  { group: "backend", items: ["Node.js", "Express", "REST APIs", "Socket.io", "BullMQ", "JWT / 2FA"] },
  { group: "databases", items: ["PostgreSQL", "MySQL", "MongoDB", "Prisma", "Redis"] },
  { group: "qa", items: ["Playwright", "Vitest", "Testing Library", "Regression Testing", "API Testing"] },
  { group: "devops", items: ["Docker", "GitHub Actions", "Git", "Postman", "Swagger"] },
];

/** Full stack of the Nest SMS platform (Nest Nepal), grouped by layer. */
export const nestSmsStack: { layer: string; items: string[] }[] = [
  {
    layer: "frontend",
    items: [
      "Next.js 16 (App Router)",
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "shadcn/ui (Radix UI)",
      "TanStack Query",
      "TanStack Table",
      "Zustand",
      "React Hook Form",
      "Zod",
      "Axios",
      "Socket.io Client",
      "Recharts",
      "Chart.js",
      "GSAP",
      "Quill",
      "jsPDF",
      "ExcelJS",
    ],
  },
  {
    layer: "backend",
    items: [
      "Node.js",
      "Express 5",
      "TypeScript",
      "Prisma 7",
      "PostgreSQL",
      "Redis",
      "BullMQ + Bull Board",
      "Socket.io (Redis adapter)",
      "SMPP",
      "JWT",
      "bcrypt",
      "Speakeasy (2FA)",
      "Firebase Admin",
      "Nodemailer + Handlebars",
      "Swagger / OpenAPI",
      "Winston",
      "Helmet",
      "Multer",
      "Sharp",
      "node-cron",
    ],
  },
  {
    layer: "testing & quality",
    items: ["Playwright", "Vitest", "Testing Library", "ESLint", "Prettier", "Husky", "commitlint"],
  },
  { layer: "devops", items: ["Docker", "Docker Compose", "GitHub Actions CI/CD"] },
];

export const experience: {
  role: string;
  org: string;
  type: string;
  period: string;
  current?: boolean;
  points: string[];
  stack?: string[];
  /** Detailed per-layer stack, shown as an expandable block. */
  fullStack?: { layer: string; items: string[] }[];
}[] = [
  {
    role: "Full Stack Developer & QA",
    org: "Nest Nepal",
    type: "Full-time",
    period: "June 2026 – Present",
    current: true,
    points: [
      "Build features end to end for a multi-portal SMS platform (admin, reseller and client portals)",
      "Developed bulk approve/reject workflows, KYC review, reseller transactions and live message monitoring",
      "Write and integrate REST APIs on a Node.js / Express backend with PostgreSQL, Prisma, Redis and BullMQ queues",
      "QA: test features across devices and browsers before release (Playwright, Vitest), review pull requests and fix regressions",
    ],
    stack: ["Next.js", "React", "TypeScript", "Node.js", "Express", "PostgreSQL", "Prisma", "Redis", "BullMQ", "Socket.io"],
    fullStack: nestSmsStack,
  },
  {
    role: "Freelance Full Stack Developer",
    org: "Self-Employed",
    type: "Freelance",
    period: "April 2025 – Present",
    points: [
      "Trikaya E-commerce (MERN): authentication, product management, order processing and REST APIs",
      "POS System (Next.js, Node.js, MySQL): full point-of-sale app with real-time dashboards and inventory/sales schemas",
      "ERP System (Next.js): dashboards, role-based UI and API integration for internal operations",
    ],
    stack: ["MongoDB", "Express", "React", "Node.js", "Next.js", "MySQL"],
  },
  {
    role: "Sales Executive – IT",
    org: "Evolve Pvt. Ltd., Thapathali",
    type: "Full-time",
    period: "Jan 2025 – March 2026",
    points: [
      "Promoted IT solutions and generated qualified leads",
      "Managed client relationships and supported deal closures",
      "Handled client issue queries and provided smooth support",
    ],
  },
];

export const projects: {
  title: string;
  year: string;
  description: string;
  image: string;
  github: string;
  tech: string[];
}[] = [
  {
    title: "Blog Management System",
    year: "2025",
    description:
      "Full blog CRUD with JWT authentication, protected routes and a responsive UI, tested with Jest.",
    image: "/images/blog.jpg",
    github: "https://github.com/Abi2947/Blog_Management_System",
    tech: ["Node.js", "Express", "MongoDB", "React", "Jest"],
  },
  {
    title: "Chat App",
    year: "2025",
    description:
      "Real-time chat between users over Socket.io, with photo upload — images stored on disk, only file names in the database.",
    image: "/images/chat1.jpg",
    github: "https://github.com/Abi2947/Chat_app",
    tech: ["MongoDB", "Express", "React", "Node.js", "Socket.io"],
  },
  {
    title: "Nepali Hand Sign Recognition",
    year: "2024",
    description:
      "Computer-vision model that recognises Nepali hand signs to assist hearing-impaired communication. Trained BiLSTM and ViT models on a self-generated dataset of 80,000 images.",
    image: "/images/NSL.png",
    github: "https://github.com/Abi2947/major_model/tree/avi",
    tech: ["Python", "Deep Learning", "BiLSTM", "ViT"],
  },
  {
    title: "Farmers Work",
    year: "2023",
    description:
      "Rental services for plots, machinery and equipment with real-time availability tracking and pesticide arrival notifications.",
    image: "/images/farmer.png",
    github: "https://github.com/Abi2947/Agro_service",
    tech: ["React", "Node.js", "MongoDB"],
  },
  {
    title: "Task Management",
    year: "2025",
    description:
      "MERN task manager with JWT auth, priorities, due dates and labels, plus a fully responsive UI.",
    image: "/images/task.jpg",
    github: "https://github.com/Abi2947/Task_Management_System",
    tech: ["MongoDB", "Express", "React", "Node.js"],
  },
  {
    title: "Event Management",
    year: "2025",
    description:
      "Full-stack event app: register, log in and manage events with full CRUD.",
    image: "/images/event.jpg",
    github: "https://github.com/Abi2947/Event_Management_System",
    tech: ["Node.js", "Express", "MongoDB", "React"],
  },
  {
    title: "Knowledge Graph",
    year: "2023",
    description:
      "Organises interconnected information into a structured graph for efficient retrieval and analysis.",
    image: "/images/graph.png",
    github: "https://github.com/Abi2947/Knowledge_Graph",
    tech: ["Python", "Neo4j", "NLP"],
  },
  {
    title: "Chess Bot",
    year: "2022",
    description: "Chess engine using search algorithms and AI techniques.",
    image: "/images/chess.png",
    github: "https://github.com/Abi2947/Game_bot",
    tech: ["Python", "Minimax"],
  },
];

export const education = [
  {
    degree: "Bachelor of Computer Engineering",
    school: "Sagarmatha Engineering College, Lalitpur (Tribhuvan University)",
    period: "Sep 2019 – Apr 2024",
  },
  {
    degree: "+2 Science",
    school: "Paramount Boarding Higher Secondary School, Butwal",
    period: "May 2017 – Apr 2019",
  },
];

export const certifications = [
  { name: "Machine Learning and AI", issuer: "Sagarmatha Engineering College", year: "2022" },
  { name: "Node.js Development", issuer: "Sagarmatha Engineering College", year: "2022" },
];
