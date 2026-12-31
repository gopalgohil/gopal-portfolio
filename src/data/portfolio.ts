export type SkillCategoryKey =
  | "all"
  | "frontend"
  | "mobile"
  | "backend"
  | "devops"
  | "databases"
  | "caching"
  | "other";

export interface WorkStackItem {
  id: string;
  name: string;
  category: Exclude<SkillCategoryKey, "all">;
  categoryLabel: string;
  tagline: string;
  description: string;
  iconType:
  | "react"
  | "reactnative"
  | "nextjs"
  | "node"
  | "express"
  | "mongodb"
  | "postgresql"
  | "prisma"
  | "redis"
  | "docker"
  | "ts"
  | "js"
  | "tailwind"
  | "nativewind"
  | "mongoose"
  | "rest"
  | "git"
  | "html"
  | "css"
  | "php"
  | "linux";
}

export interface ArchitectureNode {
  id: string;
  step: string;
  title: string;
  tech: string;
  metric: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  badge: string;
  summary: string;
  description: string;
  skills: string[];
  highlights: string[];
  metrics: { bold: string; text: string }[];
  desktopImage?: string;
  mobileImage?: string;
  liveUrl: string;
  repoUrl: string;
}

export const PORTFOLIO_DATA = {
  profile: {
    name: "Gopal Gohil",
    fullName: "Gopal Umeshbhai Gohil",
    handle: "Gopal.dev",
    initials: "GG",
    role: "Full-Stack Web & Mobile Developer",
    eyebrow: "hello world",
    shortBioBefore: "Hello, I'm Gopal, a ",
    shortBioUnderline1: "Full-Stack Developer",
    shortBioMiddle: " with ",
    shortBioUnderline2: "6+ months internship experience",
    shortBioAfter: " — ",
    shortBioUnderline3: "open to full-time roles",
    shortBioEnd: " building scalable web & mobile apps.",
    approachLead: "My approach to the work is",
    approachItalic: "logic, consistency, and scalability",
    aboutParagraph:
      "I'm Gopal Umeshbhai Gohil, a Full-Stack Web & Mobile Developer based in Vadodara, India. After completing my BCA at The Maharaja Sayajirao University (2022–2025) and a 6-month Full-Stack Developer internship at Digiflux Technologies Pvt. Ltd., I'm pursuing my MCA at Sigma University (2025–2027) and open to full-time engineering roles across React, Next.js, React Native, Node.js, MongoDB, Redis, and Docker.",
    location: "Vadodara, India",
    phone: "7041805160",
    email: "gopalgohel249@gmail.com",
    github: "https://github.com/gopalgohil",
    githubLabel: "github.com/gopalgohil",
    linkedin: "https://www.linkedin.com/in/gopal-gohil-650606278/",
    linkedinLabel: "Gopal Gohil",
    instagram: "https://www.instagram.com/__gopal12/",
    languages: ["English", "Hindi", "Gujarati"],
    internshipBadge: "Open to Full-Time Roles • Immediate Joiner",
    educationBadge: "MCA • Sigma University",
    resumeUrl: "/Gopal_Gohil_Resume.pdf",
  },

  atAGlance: [
    {
      kicker: "STATUS",
      title: "Open to Full-Time",
      subtitle: "Immediate Joiner • 6 Mo @ Digiflux",
      meta: "Available",
    },
    {
      kicker: "EDUCATION",
      title: "MCA (2025–2027)",
      subtitle: "Sigma University • BCA (MSU 2022–2025)",
      meta: "Postgrad",
    },
    {
      kicker: "WEB & MOBILE",
      title: "React, Next.js, React Native & NativeWind",
      subtitle: "Responsive Web & Cross-Platform Mobile",
      meta: "UI / UX",
    },
    {
      kicker: "BACKEND & OPS",
      title: "Node, Express, MongoDB, Redis, Docker",
      subtitle: "REST APIs, Auth, Caching & Containers",
      meta: "Full-Stack",
    },
  ],

  skillsSection: {
    heading: "My Skills",
    leftLead: "I build things for the people",
    leftItalic: "I can Design, Develop, Deploy",
    paragraph1:
      "My primary stack revolves around React.js, Next.js, and Tailwind CSS for web, React Native with NativeWind for mobile, and Node.js + Express.js on the backend with MongoDB and Redis.",
    paragraph2:
      "I've applied this stack across three industry internships — most recently a 6-month Full-Stack role at Digiflux Technologies Pvt. Ltd. — alongside production projects and my MCA coursework at Sigma University.",
    categories: [
      { key: "frontend", label: "Frontend" },
      { key: "mobile", label: "Mobile" },
      { key: "backend", label: "Backend" },
      { key: "devops", label: "DevOps" },
      { key: "databases", label: "Databases" },
      { key: "caching", label: "Caching" },
      { key: "other", label: "Other" },
    ] as { key: Exclude<SkillCategoryKey, "all">; label: string }[],
  },

  workStack: [
    {
      id: "react",
      name: "React.js",
      category: "frontend",
      categoryLabel: "Frontend",
      tagline: "Component Architecture & State",
      description:
        "Reusable hooks, predictable state flows, and fast client-side rendering for interactive web UIs.",
      iconType: "react",
    },
    {
      id: "nextjs",
      name: "Next.js",
      category: "frontend",
      categoryLabel: "Frontend",
      tagline: "App Router, SSR & API Routes",
      description:
        "Production web apps like Retro-Flow and Cravingza built with Server Components, SEO metadata, and API integration.",
      iconType: "nextjs",
    },
    {
      id: "reactnative",
      name: "React Native",
      category: "mobile",
      categoryLabel: "Mobile",
      tagline: "iOS & Android Mobile Apps",
      description:
        "Cross-platform mobile apps sharing React architecture and clean REST API integration.",
      iconType: "reactnative",
    },
    {
      id: "nativewind",
      name: "NativeWind",
      category: "mobile",
      categoryLabel: "Mobile",
      tagline: "Tailwind Styling for Mobile",
      description:
        "Consistent utility styling, dark/light themes, and responsive mobile layouts.",
      iconType: "nativewind",
    },
    {
      id: "nodejs",
      name: "Node.js",
      category: "backend",
      categoryLabel: "Backend",
      tagline: "Event-Driven Server Runtime",
      description:
        "Backend services, OTP/email flows, Razorpay payment hooks, and modular REST API layers.",
      iconType: "node",
    },
    {
      id: "express",
      name: "Express.js",
      category: "backend",
      categoryLabel: "Backend",
      tagline: "REST APIs, RBAC & JWT Auth",
      description:
        "Structured REST endpoints, JWT auth, role-based access control, and centralized error handling.",
      iconType: "express",
    },
    {
      id: "mongodb",
      name: "MongoDB",
      category: "databases",
      categoryLabel: "Databases",
      tagline: "MongoDB Atlas & Indexing",
      description:
        "Document schema design, compound indexes, and queries powering production applications.",
      iconType: "mongodb",
    },
    {
      id: "postgresql",
      name: "PostgreSQL",
      category: "databases",
      categoryLabel: "Databases",
      tagline: "Relational SQL & Performance",
      description:
        "Structured relational schemas, foreign-key integrity, and optimized queries for enterprise apps.",
      iconType: "postgresql",
    },
    {
      id: "prisma",
      name: "Prisma ORM",
      category: "databases",
      categoryLabel: "Databases",
      tagline: "Type-Safe Database Client",
      description:
        "Schema migrations, type-safe PostgreSQL queries, and clean relational data modeling.",
      iconType: "prisma",
    },
    {
      id: "redis",
      name: "Redis",
      category: "caching",
      categoryLabel: "Caching",
      tagline: "In-Memory Cache & Rate Limits",
      description:
        "Cache-aside query caching, session storage, and API rate limiting to cut database load.",
      iconType: "redis",
    },
    {
      id: "docker",
      name: "Docker",
      category: "devops",
      categoryLabel: "DevOps",
      tagline: "Containers & Compose",
      description:
        "Containerized Next.js, Express, MongoDB, and Redis setups using Dockerfiles and Docker Compose.",
      iconType: "docker",
    },
    {
      id: "tailwind",
      name: "Tailwind CSS",
      category: "frontend",
      categoryLabel: "Frontend",
      tagline: "Responsive Web Design",
      description:
        "Designing responsive, accessible interfaces quickly across both Digiflux and Technobits internships.",
      iconType: "tailwind",
    },
    {
      id: "javascript",
      name: "JavaScript",
      category: "frontend",
      categoryLabel: "Frontend",
      tagline: "Modern ES6+ & Async Patterns",
      description:
        "Writing clean asynchronous code across browser UIs and Node.js server runtimes.",
      iconType: "js",
    },
    {
      id: "typescript",
      name: "TypeScript",
      category: "frontend",
      categoryLabel: "Frontend",
      tagline: "Type-Safe Full-Stack Code",
      description:
        "Catching bugs early with strict interfaces shared across React/Next.js components and Node.js APIs.",
      iconType: "ts",
    },
    {
      id: "rest",
      name: "REST APIs",
      category: "backend",
      categoryLabel: "Backend",
      tagline: "Secure Client-Server Integration",
      description:
        "Integrating REST endpoints with JWT, Firebase Auth, Razorpay, Cloudinary, Brevo, and Nodemailer.",
      iconType: "rest",
    },
    {
      id: "git",
      name: "Git & GitHub",
      category: "other",
      categoryLabel: "Other",
      tagline: "Team Collaboration & Version Control",
      description:
        "Collaborating across engineering teams with feature branches, PR reviews, and clean commit history.",
      iconType: "git",
    },
    {
      id: "html",
      name: "HTML5",
      category: "frontend",
      categoryLabel: "Frontend",
      tagline: "Semantic Accessible Markup",
      description:
        "Structuring SEO-friendly and keyboard-accessible web documents.",
      iconType: "html",
    },
    {
      id: "css",
      name: "CSS3",
      category: "frontend",
      categoryLabel: "Frontend",
      tagline: "Responsive Web Design & Layouts",
      description:
        "Crafting modern responsive layouts, Grid/Flexbox systems, and smooth transitions.",
      iconType: "css",
    },
    {
      id: "php",
      name: "PHP",
      category: "backend",
      categoryLabel: "Backend",
      tagline: "Server-Side Web Scripting",
      description:
        "Built dynamic server-side web features integrated with HTML, CSS, JavaScript, and MongoDB during internship.",
      iconType: "php",
    },
  ] satisfies WorkStackItem[],

  experience: [
    {
      role: "Full Stack Developer Intern",
      company: "Digiflux Technologies Pvt. Ltd.",
      duration: "2026/05 — 2026/09 (6 Months • Completed)",
      location: "Vadodara, India",
      paragraphs: [
        "Completed a 6-month full-stack engineering internship working across React.js, Next.js, Node.js, Express.js, MongoDB, Tailwind CSS, Redis, and Docker.",
        "Built responsive interfaces, connected REST APIs to production databases, and shipped features collaboratively via Git and GitHub.",
      ],
    },
    {
      role: "Frontend Development Intern",
      company: "Technobits Pvt. Ltd.",
      duration: "2024/12 — 2025/03",
      location: "Vadodara, India",
      paragraphs: [
        "Worked on frontend interfaces using HTML5, CSS3, JavaScript, React.js, and Tailwind CSS with a focus on clean component structure and responsiveness.",
        "Also worked with MongoDB, Express.js, and Node.js fundamentals to support full-stack features.",
      ],
    },
    {
      role: "Frontend Developer (Internship)",
      company: "Evol Technobits Digital Pvt. Ltd.",
      duration: "Dec 2024 — Feb 2025 (3 Months)",
      location: "Vadodara, Gujarat, India • On-site",
      paragraphs: [
        "Completed a 3-month on-site Frontend Developer internship in Vadodara during the final semester of my BCA degree, building responsive web pages and interactive UI components using HTML, CSS, and JavaScript.",
        "Worked alongside backend integration using PHP and MongoDB to connect dynamic frontend flows with database-backed features.",
      ],
    },
  ],

  education: [
    {
      degree: "Master of Computer Application (MCA)",
      institution: "Sigma University",
      duration: "2025 — 2027",
      location: "Vadodara, India",
      paragraphs: [
        "Pursuing postgraduate studies in Computer Applications with a strong focus on full-stack web & mobile engineering, databases, caching strategies, and containerization.",
        "Applying academic concepts directly to real-world systems using React.js, Next.js, React Native, Node.js, MongoDB, Redis, and Docker.",
      ],
    },
    {
      degree: "Bachelor of Computer Application (BCA)",
      institution: "The Maharaja Sayajirao University",
      duration: "2022 — 2025",
      location: "Vadodara, India",
      paragraphs: [
        "Completed undergraduate studies in Computer Applications in Vadodara, building core foundations in software engineering, data structures, and database management.",
        "Gained practical industry experience during the final semester of BCA through a 3-month Frontend Developer internship at Evol Technobits Digital Pvt. Ltd. as well as a Frontend Development Internship at Technobits Pvt. Ltd.",
      ],
    },
  ],

  architectureFlow: [
    {
      id: "client",
      step: "01",
      title: "Web & Mobile UI",
      tech: "React, Next.js & React Native",
      metric: "< 100ms UI",
      detail: "Responsive Next.js/React web interfaces with Tailwind CSS and NativeWind mobile apps.",
    },
    {
      id: "api",
      step: "02",
      title: "API & Auth Layer",
      tech: "Node.js + Express.js",
      metric: "REST / JWT / RBAC",
      detail: "Modular Express REST APIs with JWT, Firebase Auth, RBAC, Razorpay, and OTP flows.",
    },
    {
      id: "cache",
      step: "03",
      title: "Speed Layer",
      tech: "Redis",
      metric: "~2ms Cache",
      detail: "Hot-key caching, session tokens, and rate limiting to keep endpoints ultra-responsive.",
    },
    {
      id: "db",
      step: "04",
      title: "Data & Runtime",
      tech: "MongoDB Atlas + Docker",
      metric: "Containerized",
      detail: "Indexed MongoDB Atlas collections running alongside Redis & Node inside Docker Compose.",
    },
  ] satisfies ArchitectureNode[],

  projects: [
    {
      id: "cravingza",
      title: "Cravingza — Full-Stack Food Ordering Platform",
      badge: "Full-Stack E-Commerce",
      summary:
        "Multi-role food ordering platform with Customer, Restaurant Admin, and Super Admin dashboards + Razorpay.",
      description:
        "Developed a full-stack food ordering platform using Next.js, Express.js, Node.js, and MongoDB. Features customer auth, restaurant browsing, search & filtering, shopping cart, order management, Restaurant Admin dashboards, and a Super Admin Panel with JWT, Firebase Google Sign-In, Razorpay payments, Cloudinary storage, and email OTP verification.",
      skills: ["Next.js", "React.js", "Express.js", "Node.js", "MongoDB", "REST APIs"],
      highlights: [
        "Built 3 role-based interfaces: Customer App, Restaurant Admin Dashboard, and Super Admin Panel",
        "Integrated Razorpay payment gateway, Cloudinary image storage, and email OTP verification",
        "Combined JWT authentication with Firebase Google Sign-In and dynamic search/filtering",
      ],
      metrics: [
        { bold: "3 Panels", text: "Customer, Admin & Super Admin" },
        { bold: "Razorpay", text: "Google Sign-In & Cloudinary" },
      ],
      desktopImage: "/projects/cravingza-desktop.jpg",
      mobileImage: "/projects/cravingza-mobile.jpg",
      liveUrl: "https://cravingza.vercel.app/",
      repoUrl: "https://github.com/gopalgohil/Cravingza",
    },
    {
      id: "retro-flow",
      title: "Retro-Flow — Project Management Application",
      badge: "Live Project",
      summary:
        "Full-stack project & sprint management platform with RBAC, Firebase Auth, and Brevo email notifications.",
      description:
        "Developed a full-stack project management application using Next.js, React.js, Express.js, Node.js, and MongoDB Atlas. Implemented REST API development and integration, Firebase authentication, Brevo email notifications, role-based access control (RBAC), project and team management, sprint planning, and task management.",
      skills: ["Next.js", "React.js", "Express.js", "Node.js", "MongoDB", "REST APIs"],
      highlights: [
        "Implemented Role-Based Access Control (RBAC) for projects, teams, sprints, and tasks",
        "Integrated Firebase Authentication and automated Brevo email notifications",
        "Secure frontend-backend REST API communication backed by MongoDB Atlas",
      ],
      metrics: [
        { bold: "RBAC", text: "Sprints, Teams & Tasks" },
        { bold: "Live", text: "Firebase + Brevo REST APIs" },
      ],
      desktopImage: "/projects/retroflow-desktop.png",
      mobileImage: "/projects/retroflow-mobile.jpg",
      liveUrl: "https://retro.digiflux.click/login",
      repoUrl: "https://github.com/gopalgohil/RetroFlow",
    },
    {
      id: "spendwise",
      title: "SpendWise — Full-Stack Expense Tracker",
      badge: "MERN Full-Stack",
      summary:
        "Personal finance & budget management app with Firebase Auth, Nodemailer OTP, JWT, and responsive dashboard.",
      description:
        "Designed and developed a full-stack expense tracker using React.js, Node.js, Express.js, and MongoDB. Integrated Firebase Authentication, Nodemailer OTP verification, JWT-based authentication, expense CRUD operations, budget management, and a responsive analytics dashboard.",
      skills: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "REST APIs"],
      highlights: [
        "Integrated Firebase Authentication, JWT security, and Nodemailer OTP verification",
        "Full expense CRUD operations with category-wise budget tracking",
        "Responsive dashboard built with React.js and Tailwind CSS",
      ],
      metrics: [
        { bold: "JWT + OTP", text: "Firebase & Nodemailer Auth" },
        { bold: "Full CRUD", text: "Budgets & Expense Analytics" },
      ],
      desktopImage: "/projects/spendwise-desktop.jpg",
      mobileImage: "/projects/spendwise-mobile.png",
      liveUrl: "https://expense-tracker-omega-one-84.vercel.app/dashboard",
      repoUrl: "https://github.com/gopalgohil/Expense_Tracker",
    },
    {
      id: "appraisal",
      title: "Performance Appraisal — Employee Performance Management",
      badge: "Enterprise Full-Stack",
      summary:
        "Employee performance appraisal platform with role-wise RBAC, PostgreSQL + Prisma ORM, and Redis caching.",
      description:
        "Developed a full-stack employee performance management application using React.js, Node.js, and Express.js with role-wise permissions (RBAC). Powered by PostgreSQL with Prisma ORM as the main relational database and Redis for fast temporary data storage.",
      skills: ["React.js", "Node.js", "Express.js", "PostgreSQL", "Prisma ORM", "Redis"],
      highlights: [
        "Implemented role-wise permissions (RBAC) across review workflows",
        "Modeled relational appraisal records with PostgreSQL and Prisma ORM",
        "Integrated Redis for fast temporary data caching and smooth responses",
      ],
      metrics: [
        { bold: "RBAC", text: "Role-Wise Review Permissions" },
        { bold: "Postgres + Redis", text: "Prisma ORM & Fast Cache" },
      ],
      liveUrl: "https://github.com/gopalgohil",
      repoUrl: "https://github.com/gopalgohil",
    },
  ] as ProjectItem[],
};
