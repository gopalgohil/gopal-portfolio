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
      "Full-Stack Web & Mobile Developer from Vadodara, India (Full Name: Gopal Umeshbhai Gohil), currently open to full-time opportunities. Recently completed a 6-month Full-Stack Developer Internship at Digiflux Technologies Pvt. Ltd. alongside prior frontend internships, while pursuing MCA at Sigma University (2025–2027) after BCA from MSU (2022–2025). Experienced in React.js, Next.js, React Native, NativeWind, Node.js, Express.js, MongoDB, Redis, and Docker.",
    location: "Vadodara, India",
    phone: "7041805160",
    email: "gopalgohel249@gmail.com",
    github: "https://github.com/gopalgohil",
    githubLabel: "github.com/gopalgohil",
    linkedin: "https://www.linkedin.com/in/gopal-gohil",
    linkedinLabel: "Gopal Gohil",
    instagram: "https://www.instagram.com/__gopal12/",
    languages: ["English", "Hindi", "Gujarati"],
    internshipBadge: "Open to Full-Time Roles • Immediate Joiner",
    educationBadge: "MCA • Sigma University",
    resumeUrl: "/Gopal_Gohil_Resume.pdf",
  },

  atAGlance: [
    {
      kicker: "AVAILABILITY",
      title: "Open to Full-Time Roles",
      subtitle: "6-Month Full-Stack @ Digiflux (Completed)",
      meta: "Hire Ready",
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
      "My go-to stack is Next.js & React.js for web and React Native with NativeWind for mobile apps, paired with Node.js and Express.js on the backend — backed by MongoDB and Redis for high-speed caching.",
    paragraph2:
      "Completed a 6-month Full-Stack internship at Digiflux Technologies Pvt. Ltd. as well as prior Frontend internships at Technobits Pvt. Ltd. and Evol Technobits Digital Pvt. Ltd., alongside my MCA at Sigma University — shipping responsive UIs, REST APIs, and Dockerized workflows.",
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
      tagline: "Component Architecture & Interactive UI",
      description:
        "Crafting modular, responsive user interfaces with reusable hooks, clean state flows, and smooth interactions.",
      iconType: "react",
    },
    {
      id: "nextjs",
      name: "Next.js",
      category: "frontend",
      categoryLabel: "Frontend",
      tagline: "App Router, SSR & Performance",
      description:
        "Building SEO-friendly, high-speed web applications like Retro-Flow & Cravingza with Server Components and API integration.",
      iconType: "nextjs",
    },
    {
      id: "reactnative",
      name: "React Native",
      category: "mobile",
      categoryLabel: "Mobile",
      tagline: "Cross-Platform iOS & Android Apps",
      description:
        "Building smooth cross-platform mobile applications sharing React patterns and clean REST API integrations.",
      iconType: "reactnative",
    },
    {
      id: "nativewind",
      name: "NativeWind",
      category: "mobile",
      categoryLabel: "Mobile",
      tagline: "Tailwind CSS for React Native",
      description:
        "Styling mobile screens rapidly with consistent utility classes, dark-mode tokens, and responsive layouts.",
      iconType: "nativewind",
    },
    {
      id: "nodejs",
      name: "Node.js",
      category: "backend",
      categoryLabel: "Backend",
      tagline: "Event-Driven Server Runtime",
      description:
        "Developing non-blocking backend services, OTP/email workflows, payment integrations, and modular API layers.",
      iconType: "node",
    },
    {
      id: "express",
      name: "Express.js",
      category: "backend",
      categoryLabel: "Backend",
      tagline: "REST APIs, RBAC & JWT Auth",
      description:
        "Structuring scalable REST endpoints, JWT authentication, role-based access control, and centralized error handling.",
      iconType: "express",
    },
    {
      id: "mongodb",
      name: "MongoDB",
      category: "databases",
      categoryLabel: "Databases",
      tagline: "MongoDB Atlas & Schema Design",
      description:
        "Designing flexible document schemas, compound indexes, and queries powering production full-stack apps.",
      iconType: "mongodb",
    },
    {
      id: "redis",
      name: "Redis",
      category: "caching",
      categoryLabel: "Caching",
      tagline: "In-Memory Caching & Rate Limiting",
      description:
        "Reducing database load and API latency using cache-aside patterns, session storage, and rate limiting.",
      iconType: "redis",
    },
    {
      id: "docker",
      name: "Docker",
      category: "devops",
      categoryLabel: "DevOps",
      tagline: "Containers & Multi-Service Compose",
      description:
        "Containerizing Next.js, Express, MongoDB, and Redis into reproducible environments with Dockerfiles & Compose.",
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
        "Completed a 6-month full-stack web application internship using React.js, Next.js, Node.js, Express.js, MongoDB, and Tailwind CSS — alongside Redis caching and Dockerized development workflows.",
        "Built responsive, user-friendly application interfaces, integrated secure REST APIs, and collaborated with the engineering team on live production modules using Git and GitHub.",
      ],
    },
    {
      role: "Frontend Development Intern",
      company: "Technobits Pvt. Ltd.",
      duration: "2024/12 — 2025/03",
      location: "Vadodara, India",
      paragraphs: [
        "Completed a frontend development internship focused on HTML5, CSS3, JavaScript, React.js, and Tailwind CSS to deliver responsive web interfaces and improve code efficiency.",
        "Explored backend fundamentals with MongoDB, Express.js, and Node.js, contributing directly to full-stack project development.",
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
      repoUrl: "https://github.com/gopalgohil",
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
      liveUrl: "https://github.com/gopalgohil",
      repoUrl: "https://github.com/gopalgohil",
    },
  ] as ProjectItem[],
};
