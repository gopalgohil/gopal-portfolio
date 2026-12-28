"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Code2,
  FileText,
  FolderGit2,
  Globe,
  Home,
  Layers,
  Mail,
  MapPin,
  MessageSquare,
  Moon,
  Phone,
  Smartphone,
  Monitor,
  Sun,
} from "lucide-react";
import { PORTFOLIO_DATA, SkillCategoryKey } from "@/data/portfolio";
import { StackIcon } from "@/components/StackIcon";

export default function PortfolioClient() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [skillCategory, setSkillCategory] = useState<SkillCategoryKey>("all");
  const [selectedSkillName, setSelectedSkillName] = useState<string>("React.js");
  const [projectFilterSkill, setProjectFilterSkill] = useState<string | null>(null);
  const [activeProjectIndex, setActiveProjectIndex] = useState<number>(0);
  const [slideDirection, setSlideDirection] = useState<"next" | "prev" | "fade">("fade");
  const [mobilePreviewMode, setMobilePreviewMode] = useState<"mobile" | "desktop">("mobile");
  const touchStartX = useRef<number | null>(null);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [cmdQuery, setCmdQuery] = useState("");
  const [toast, setToast] = useState<string | null>(null);

  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [senderPhone, setSenderPhone] = useState("");
  const [senderMessage, setSenderMessage] = useState("");
  const [sending, setSending] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem("portfolio-theme");
    if (saved === "light" || saved === "dark") {
      setTheme(saved);
      document.documentElement.setAttribute("data-theme", saved);
    }
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setCmdOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((current) => (current === message ? null : current));
    }, 2800);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      window.localStorage.setItem("portfolio-theme", next);
      return next;
    });
  }, []);

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_DATA.profile.email);
      showToast(`Copied ${PORTFOLIO_DATA.profile.email}`);
    } catch {
      showToast(`Email: ${PORTFOLIO_DATA.profile.email}`);
    }
  }, [showToast]);

  const inspectedSkill = useMemo(() => {
    return (
      PORTFOLIO_DATA.workStack.find((s) => s.name === selectedSkillName) ??
      PORTFOLIO_DATA.workStack[0]
    );
  }, [selectedSkillName]);

  const filteredProjects = useMemo(() => {
    if (!projectFilterSkill) return PORTFOLIO_DATA.projects;
    return PORTFOLIO_DATA.projects.filter((p) => p.skills.includes(projectFilterSkill));
  }, [projectFilterSkill]);

  const safeProjectIndex =
    filteredProjects.length > 0 ? activeProjectIndex % filteredProjects.length : 0;
  const currentProject = filteredProjects[safeProjectIndex] ?? PORTFOLIO_DATA.projects[0];

  const handlePrevProject = () => {
    if (filteredProjects.length === 0) return;
    setSlideDirection("prev");
    setActiveProjectIndex((prev) => (prev - 1 + filteredProjects.length) % filteredProjects.length);
  };

  const handleNextProject = () => {
    if (filteredProjects.length === 0) return;
    setSlideDirection("next");
    setActiveProjectIndex((prev) => (prev + 1) % filteredProjects.length);
  };

  const handleSelectProjectIndex = (idx: number) => {
    if (idx === safeProjectIndex) return;
    setSlideDirection(idx > safeProjectIndex ? "next" : "prev");
    setActiveProjectIndex(idx);
  };

  const handleCategoryToggle = (key: Exclude<SkillCategoryKey, "all">) => {
    setSkillCategory((prev) => (prev === key ? "all" : key));
  };

  const handleSkillClick = (skillName: string) => {
    setSelectedSkillName(skillName);
    const hasProjects = PORTFOLIO_DATA.projects.some((p) => p.skills.includes(skillName));
    if (hasProjects) {
      setProjectFilterSkill((prev) => (prev === skillName ? null : skillName));
      setActiveProjectIndex(0);
    } else {
      setProjectFilterSkill(null);
    }
  };

  const commandActions = useMemo(() => {
    const base = [
      {
        id: "jump-overview",
        label: "Jump to Top / At-a-Glance Hero",
        hint: "Overview",
        run: () => window.scrollTo({ top: 0, behavior: "smooth" }),
      },
      {
        id: "jump-skills",
        label: "Jump to My Skills & Work Stack",
        hint: "Skills",
        run: () => document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" }),
      },
      {
        id: "jump-projects",
        label: "Jump to Featured Projects",
        hint: "Projects",
        run: () => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" }),
      },
      {
        id: "jump-experience",
        label: "Jump to Digiflux Internship & Sigma University MCA",
        hint: "Experience",
        run: () => document.getElementById("experience")?.scrollIntoView({ behavior: "smooth" }),
      },
      {
        id: "jump-contact",
        label: "Jump to Contact",
        hint: "Contact",
        run: () => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }),
      },
      {
        id: "open-resume",
        label: "Open Resume PDF",
        hint: "Resume",
        run: () => window.open(PORTFOLIO_DATA.profile.resumeUrl, "_blank", "noopener,noreferrer"),
      },
      {
        id: "toggle-theme",
        label: `Switch to ${theme === "dark" ? "Light" : "Dark"} Mode`,
        hint: "Theme",
        run: toggleTheme,
      },
      {
        id: "copy-email",
        label: `Copy Email (${PORTFOLIO_DATA.profile.email})`,
        hint: "Action",
        run: copyEmail,
      },
      ...PORTFOLIO_DATA.workStack.slice(0, 9).map((skill) => ({
        id: `skill-${skill.id}`,
        label: `Inspect & Filter by ${skill.name}`,
        hint: skill.categoryLabel,
        run: () => {
          setSelectedSkillName(skill.name);
          setProjectFilterSkill(skill.name);
          document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
        },
      })),
    ];

    const q = cmdQuery.trim().toLowerCase();
    if (!q) return base;
    return base.filter(
      (item) => item.label.toLowerCase().includes(q) || item.hint.toLowerCase().includes(q)
    );
  }, [cmdQuery, theme, toggleTheme, copyEmail]);

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !senderMessage.trim()) {
      showToast("Please fill in name, email, and message.");
      return;
    }

    const cleanPhone = senderPhone.trim();
    if (cleanPhone && !/^\d{9,10}$/.test(cleanPhone)) {
      showToast("Contact number must be 9 or 10 digits.");
      return;
    }

    setSending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: senderName.trim(),
          email: senderEmail.trim(),
          phone: senderPhone.trim(),
          message: senderMessage.trim(),
        }),
      });
      const data = (await res.json()) as { error?: string; message?: string };
      if (!res.ok) {
        showToast(data.error || "Could not send message. Please try again.");
        return;
      }
      showToast(`Thanks ${senderName.trim()}! Message sent to Gopal.`);
      setSenderName("");
      setSenderEmail("");
      setSenderPhone("");
      setSenderMessage("");
    } catch {
      showToast("Network error — please try again or email directly.");
    } finally {
      setSending(false);
    }
  };

  const slideVariants = {
    enter: (dir: "next" | "prev" | "fade") => ({
      opacity: 0,
      x: dir === "next" ? 42 : dir === "prev" ? -42 : 0,
      y: dir === "fade" ? 12 : 0,
      scale: 0.985,
    }),
    center: {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
    },
    exit: (dir: "next" | "prev" | "fade") => ({
      opacity: 0,
      x: dir === "next" ? -42 : dir === "prev" ? 42 : 0,
      y: dir === "fade" ? -8 : 0,
      scale: 0.985,
    }),
  };

  return (
    <MotionConfig reducedMotion="user">
      {/* TOP NAVIGATION */}
      <header className="topbar">
        <div className="container topbar-inner">
          <a href="#" className="brand-stack">
            <span className="brand-handle">{PORTFOLIO_DATA.profile.handle}</span>
            <span className="brand-sub">portfolio</span>
          </a>

          <div className="nav-right">
            <nav className="nav-links" aria-label="Primary navigation">
              <a href="#skills" className="nav-link">
                Skills
              </a>
              <a href="#projects" className="nav-link">
                Projects
              </a>
              <a href="#experience" className="nav-link">
                Experience
              </a>
              <a href="#education" className="nav-link">
                Education
              </a>
            </nav>

            <div className="nav-actions">
              <button
                type="button"
                className="icon-btn"
                onClick={toggleTheme}
                aria-label="Toggle Dark or Light Mode"
              >
                {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
              </button>

              <a href="#contact" className="contact-pill-btn">
                <MessageSquare size={15} />
                Contact
              </a>
            </div>
          </div>
        </div>
      </header>

      <main className="container">
        {/* HERO SECTION */}
        <section className="hero-section" aria-label="Hero overview">
          <motion.p
            className="hero-eyebrow serif-italic"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            {PORTFOLIO_DATA.profile.eyebrow}
          </motion.p>

          <div className="hero-split">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <h1 className="hero-headline">
                I build <span className="serif-italic">&amp;</span> craft scalable web apps for
                users, that solve <span className="serif-italic">real-world tasks</span>
              </h1>

              <div className="hero-cta-row">
                <motion.a
                  href="#projects"
                  className="btn btn-gradient"
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 400, damping: 24 }}
                >
                  See Projects
                  <ArrowRight size={16} />
                </motion.a>
                <motion.a
                  href={PORTFOLIO_DATA.profile.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline-purple"
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 400, damping: 24 }}
                >
                  <FileText size={15} />
                  Resume &amp; Info
                </motion.a>
              </div>
            </motion.div>

            <motion.p
              className="hero-bio-right"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            >
              {PORTFOLIO_DATA.profile.shortBioBefore}
              <span className="underline-highlight">
                {PORTFOLIO_DATA.profile.shortBioUnderline1}
              </span>
              {PORTFOLIO_DATA.profile.shortBioMiddle}
              <span className="underline-highlight">
                {PORTFOLIO_DATA.profile.shortBioUnderline2}
              </span>
              {PORTFOLIO_DATA.profile.shortBioAfter}
              <span className="underline-highlight">
                {PORTFOLIO_DATA.profile.shortBioUnderline3}
              </span>
              {PORTFOLIO_DATA.profile.shortBioEnd}
            </motion.p>
          </div>

          {/* AT-A-GLANCE STRIP */}
          <div className="glance-strip" aria-label="Quick summary at a glance">
            {PORTFOLIO_DATA.atAGlance.map((item, idx) => (
              <motion.div
                key={item.kicker}
                className="glance-item"
                initial={{ opacity: 0, x: idx < 2 ? -36 : 36, y: 10 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{
                  duration: 0.52,
                  delay: idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{
                  y: -5,
                  transition: { type: "spring", stiffness: 360, damping: 22 },
                }}
              >
                <div className="glance-top">
                  <span className="kicker">{item.kicker}</span>
                  <span className="badge-pill">{item.meta}</span>
                </div>
                <strong>{item.title}</strong>
                <span>{item.subtitle}</span>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ABOUT / APPROACH SECTION */}
        <motion.section
          className="about-section"
          aria-label="About and approach"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="geo-mark" aria-hidden="true">
            <svg width="46" height="46" viewBox="0 0 48 48" fill="none">
              <defs>
                <linearGradient id="geoGrad" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#ec4899" />
                  <stop offset="100%" stopColor="#a855f7" />
                </linearGradient>
              </defs>
              <circle cx="22" cy="14" r="9" stroke="url(#geoGrad)" strokeWidth="1.6" />
              <rect x="8" y="18" width="16" height="16" stroke="url(#geoGrad)" strokeWidth="1.6" />
              <polygon points="22,22 38,31 22,40" stroke="url(#geoGrad)" strokeWidth="1.6" />
            </svg>
          </div>

          <h2 className="about-name">{PORTFOLIO_DATA.profile.name}</h2>

          <div className="about-split">
            <motion.div
              initial={{ opacity: 0, x: -48 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="approach-lead">{PORTFOLIO_DATA.profile.approachLead}</p>
              <p className="approach-italic serif-italic">{PORTFOLIO_DATA.profile.approachItalic}</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 48 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="about-body">{PORTFOLIO_DATA.profile.aboutParagraph}</p>

              <div className="about-social-row" aria-label="Social and contact links">
                <a
                  href={PORTFOLIO_DATA.profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="about-social-btn"
                  aria-label="GitHub"
                  title="GitHub"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.7 1.25 3.36.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a10.9 10.9 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.24 2.75.12 3.04.74.81 1.18 1.84 1.18 3.1 0 4.42-2.69 5.4-5.25 5.68.41.36.78 1.07.78 2.15 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
                  </svg>
                </a>
                <a
                  href={PORTFOLIO_DATA.profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="about-social-btn"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                </a>
                <a
                  href={PORTFOLIO_DATA.profile.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="about-social-btn"
                  aria-label="Instagram"
                  title="Instagram"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                </a>
                <a
                  href={`mailto:${PORTFOLIO_DATA.profile.email}`}
                  className="about-social-btn"
                  aria-label="Email"
                  title={PORTFOLIO_DATA.profile.email}
                >
                  <Mail size={18} />
                </a>
                <a
                  href={`tel:${PORTFOLIO_DATA.profile.phone}`}
                  className="about-social-btn"
                  aria-label="Phone"
                  title={PORTFOLIO_DATA.profile.phone}
                >
                  <Phone size={18} />
                </a>
              </div>
            </motion.div>
          </div>
        </motion.section>

        {/* MY SKILLS SECTION (Exact Reference Layout: Overlapping Circles + Split Intro + Skills -> + Work Stack ->) */}
        <motion.section
          id="skills"
          className="skills-editorial"
          aria-label="My Skills"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.12 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="geo-mark" aria-hidden="true">
            <svg width="56" height="36" viewBox="0 0 56 36" fill="none">
              <defs>
                <linearGradient id="vennGrad" x1="0" y1="0" x2="56" y2="36" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#ec4899" />
                  <stop offset="100%" stopColor="#a855f7" />
                </linearGradient>
              </defs>
              <circle cx="20" cy="18" r="14" stroke="url(#vennGrad)" strokeWidth="1.6" />
              <circle cx="34" cy="18" r="14" stroke="url(#vennGrad)" strokeWidth="1.6" />
            </svg>
          </div>

          <h2 className="skills-heading">{PORTFOLIO_DATA.skillsSection.heading}</h2>

          <div className="skills-intro-split">
            <motion.div
              initial={{ opacity: 0, x: -44 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="approach-lead">{PORTFOLIO_DATA.skillsSection.leftLead}</p>
              <p className="approach-italic serif-italic">
                {PORTFOLIO_DATA.skillsSection.leftItalic}
              </p>
            </motion.div>
            <motion.div
              className="skills-paragraphs"
              initial={{ opacity: 0, x: 44 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.58, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="about-body">{PORTFOLIO_DATA.skillsSection.paragraph1}</p>
              <p className="about-body">{PORTFOLIO_DATA.skillsSection.paragraph2}</p>
            </motion.div>
          </div>

          {/* Row 1: Skills -> Category Pills */}
          <div className="skills-row">
            <motion.div
              className="skills-row-label"
              initial={{ opacity: 0, x: -36 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
            >
              <span>Skills</span>
              <span className="skills-row-arrow">→</span>
            </motion.div>

            <motion.div
              className="skill-cat-list"
              role="tablist"
              aria-label="Skill Categories"
              initial={{ opacity: 0, x: 36 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.52, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            >
              {PORTFOLIO_DATA.skillsSection.categories.map((cat) => (
                <button
                  key={cat.key}
                  type="button"
                  className={`skill-cat-pill ${skillCategory === cat.key ? "active" : ""}`}
                  onClick={() => handleCategoryToggle(cat.key)}
                >
                  {cat.label}
                </button>
              ))}
            </motion.div>
          </div>

          {/* Row 2: Work Stack -> 4-Column Icon Grid */}
          <div className="skills-row">
            <motion.div
              className="skills-row-label"
              initial={{ opacity: 0, x: -36 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
            >
              <span>Work Stack</span>
              <span className="skills-row-arrow">→</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 36 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="work-stack-grid">
                {PORTFOLIO_DATA.workStack.map((item) => {
                  const isDimmed = skillCategory !== "all" && item.category !== skillCategory;
                  const isSelected = selectedSkillName === item.name;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      className={`work-stack-item ${isSelected ? "selected" : ""} ${
                        isDimmed ? "dimmed" : ""
                      }`}
                      onClick={() => handleSkillClick(item.name)}
                      title={`Click to inspect ${item.name}`}
                    >
                      <span className="work-stack-icon">
                        <StackIcon type={item.iconType} />
                      </span>
                      <span>{item.name}</span>
                    </button>
                  );
                })}
              </div>

              <div className="stack-inspector-bar" aria-live="polite">
                <div>
                  <strong>
                    {inspectedSkill.name} — {inspectedSkill.tagline}
                  </strong>
                  <p>{inspectedSkill.description}</p>
                </div>
                <span className="badge-pill">{inspectedSkill.categoryLabel}</span>
              </div>
            </motion.div>
          </div>
        </motion.section>

        {/* PROJECTS SHOWCASE CAROUSEL (Matches Reference Device Frame + Thumbnails + Split Details) */}
        <motion.section
          id="projects"
          className="projects-showcase-section"
          aria-label="Projects"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.1 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="geo-mark" aria-hidden="true">
            <svg width="52" height="42" viewBox="0 0 52 42" fill="none">
              <defs>
                <linearGradient id="projTrianglesGrad" x1="0" y1="0" x2="52" y2="42" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#ec4899" />
                  <stop offset="100%" stopColor="#a855f7" />
                </linearGradient>
              </defs>
              <polygon points="8,6 30,21 8,36" stroke="url(#projTrianglesGrad)" strokeWidth="1.6" />
              <polygon points="22,6 44,21 22,36" stroke="url(#projTrianglesGrad)" strokeWidth="1.6" />
            </svg>
          </div>

          <div className="section-header" style={{ marginBottom: "1.4rem" }}>
            <h2 className="editorial-section-heading" style={{ margin: 0 }}>
              Projects
            </h2>

            <div style={{ display: "flex", alignItems: "center", gap: "0.65rem", flexWrap: "wrap" }}>
              {currentProject.mobileImage && (
                <div className="mobile-view-toggle" role="group" aria-label="Preview device">
                  <button
                    type="button"
                    className={`mobile-toggle-btn ${mobilePreviewMode === "mobile" ? "active" : ""}`}
                    onClick={() => setMobilePreviewMode("mobile")}
                  >
                    <Smartphone size={13} /> Mobile
                  </button>
                  <button
                    type="button"
                    className={`mobile-toggle-btn ${mobilePreviewMode === "desktop" ? "active" : ""}`}
                    onClick={() => setMobilePreviewMode("desktop")}
                  >
                    <Monitor size={13} /> Desktop
                  </button>
                </div>
              )}
              <span style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>
                {projectFilterSkill
                  ? `Filtered by ${projectFilterSkill} (${filteredProjects.length})`
                  : `${safeProjectIndex + 1} / ${filteredProjects.length} Projects`}
              </span>
              {projectFilterSkill && (
                <button
                  type="button"
                  className="tab-btn active"
                  onClick={() => {
                    setProjectFilterSkill(null);
                    setActiveProjectIndex(0);
                  }}
                >
                  Clear ✕
                </button>
              )}
            </div>
          </div>

          {/* Device Showcase Stage */}
          <div
            className="showcase-stage"
            onTouchStart={(e) => {
              touchStartX.current = e.changedTouches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const delta = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
              touchStartX.current = null;
              if (delta < -45) handleNextProject();
              else if (delta > 45) handlePrevProject();
            }}
          >
            <button
              type="button"
              className="showcase-arrow"
              onClick={handlePrevProject}
              aria-label="Previous project"
            >
              <ArrowLeft size={16} />
            </button>

            <AnimatePresence mode="wait" custom={slideDirection}>
              <motion.div
                key={currentProject.id}
                custom={slideDirection}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                className="showcase-devices"
              >
              {/* Desktop / Tablet Bezel (also serves Mobile toggle on small screens) */}
              <div
                className={`device-tablet ${
                  currentProject.mobileImage && mobilePreviewMode === "mobile"
                    ? "mobile-mode-active"
                    : ""
                }`}
              >
                {currentProject.desktopImage ? (
                  <>
                    <img
                      src={currentProject.desktopImage}
                      alt={`${currentProject.title} desktop preview`}
                      className={`device-img ${
                        currentProject.mobileImage && mobilePreviewMode === "mobile"
                          ? "hide-on-mobile-mode"
                          : ""
                      }`}
                    />
                    {currentProject.mobileImage && (
                      <img
                        src={currentProject.mobileImage}
                        alt={`${currentProject.title} mobile preview`}
                        className={`device-img show-on-mobile-mode ${
                          mobilePreviewMode === "mobile" ? "is-active" : ""
                        }`}
                      />
                    )}
                  </>
                ) : (
                  <div className="device-fallback">
                    <div className="device-fallback-bar">
                      <span className="badge-pill">{currentProject.badge}</span>
                      <span className="device-url">
                        <Globe size={12} /> {currentProject.id}.app
                      </span>
                    </div>
                    <h3 className="device-fallback-title">{currentProject.title}</h3>
                    <p className="device-fallback-summary">{currentProject.summary}</p>
                    <div className="project-skills" style={{ justifyContent: "center" }}>
                      {currentProject.skills.map((skill) => (
                        <span key={skill} className="tech-chip">
                          {skill}
                        </span>
                      ))}
                    </div>
                    <span className="device-placeholder-note">
                      MERN Full-Stack • JWT &amp; OTP Auth
                    </span>
                  </div>
                )}
              </div>

              {/* Mobile Phone Bezel */}
              <div className="device-phone">
                {currentProject.mobileImage ? (
                  <img
                    src={currentProject.mobileImage}
                    alt={`${currentProject.title} mobile preview`}
                    className="device-img"
                  />
                ) : (
                  <div className="phone-fallback">
                    <div className="phone-notch" />
                    <span className="kicker" style={{ fontSize: "0.62rem" }}>
                      RESPONSIVE UI
                    </span>
                    <strong className="phone-fallback-title">{currentProject.title.split("—")[0]}</strong>
                    <p className="phone-fallback-sub">{currentProject.badge}</p>
                    <div className="phone-pill-dots">
                      {currentProject.skills.slice(0, 3).map((s) => (
                        <span key={s} className="tech-chip" style={{ fontSize: "0.64rem" }}>
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              </motion.div>
            </AnimatePresence>

            <button
              type="button"
              className="showcase-arrow"
              onClick={handleNextProject}
              aria-label="Next project"
            >
              <ArrowRight size={16} />
            </button>
          </div>

          {/* Thumbnail Dock */}
          <div className="showcase-thumbs-wrap">
            <div className="showcase-thumbs" role="tablist" aria-label="Select project">
              {filteredProjects.map((proj, idx) => (
                <button
                  key={proj.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === safeProjectIndex}
                  className={`thumb-item ${idx === safeProjectIndex ? "active" : ""}`}
                  onClick={() => handleSelectProjectIndex(idx)}
                  title={proj.title}
                >
                  {proj.desktopImage ? (
                    <img src={proj.desktopImage} alt={proj.title} className="thumb-img" />
                  ) : (
                    <span className="thumb-fallback-label">{proj.title.split("—")[0]}</span>
                  )}
                  <span className="thumb-number">{idx + 1}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Bottom Split Project Details */}
          <AnimatePresence mode="wait" custom={slideDirection}>
            <motion.div
              key={`meta-${currentProject.id}`}
              custom={slideDirection}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="showcase-details-split"
            >
            <div className="showcase-left-meta">
              <h3 className="showcase-project-title serif-italic">{currentProject.title}</h3>
              <div className="showcase-metrics">
                {currentProject.metrics.map((m) => (
                  <div key={m.bold} className="showcase-metric-row">
                    <strong>{m.bold}</strong> <span>{m.text}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="showcase-right-meta">
              <div className="showcase-action-row">
                <a
                  href={currentProject.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline-purple"
                >
                  <ArrowUpRight size={15} />
                  Live
                </a>
                <a
                  href={currentProject.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-chip-btn"
                >
                  <Code2 size={14} />
                  GitHub Repo
                </a>
              </div>

              <p className="about-body">{currentProject.description}</p>

              <div className="project-skills">
                {currentProject.skills.map((skill) => (
                  <button
                    key={skill}
                    type="button"
                    className={`tech-chip ${projectFilterSkill === skill ? "highlighted" : ""}`}
                    onClick={() => handleSkillClick(skill)}
                  >
                    {skill}
                  </button>
                ))}
              </div>
            </div>
            </motion.div>
          </AnimatePresence>
        </motion.section>

        {/* WORK EXPERIENCE (Matches Reference Overlapping Squares + Left Date Stem + Right Paragraphs) */}
        <motion.section
          id="experience"
          className="editorial-timeline-section"
          aria-label="Work Experience"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.12 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="geo-mark" aria-hidden="true">
            <svg width="46" height="46" viewBox="0 0 46 46" fill="none">
              <defs>
                <linearGradient id="expSquaresGrad" x1="0" y1="0" x2="46" y2="46" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#ec4899" />
                  <stop offset="100%" stopColor="#a855f7" />
                </linearGradient>
              </defs>
              <rect x="6" y="6" width="22" height="22" stroke="url(#expSquaresGrad)" strokeWidth="1.6" />
              <rect x="16" y="16" width="22" height="22" stroke="url(#expSquaresGrad)" strokeWidth="1.6" />
            </svg>
          </div>

          <div className="section-header" style={{ marginBottom: "2rem" }}>
            <h2 className="editorial-section-heading" style={{ margin: 0 }}>
              Work Experience
            </h2>
            <a
              href={PORTFOLIO_DATA.profile.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline-purple"
            >
              <FileText size={15} />
              View Resume PDF
            </a>
          </div>

          <div className="editorial-timeline-list">
            {PORTFOLIO_DATA.experience.map((exp) => (
              <article key={exp.company} className="editorial-timeline-row">
                <motion.div
                  className="editorial-timeline-left"
                  initial={{ opacity: 0, x: -48 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
                >
                  <h3 className="editorial-role-title">{exp.role}</h3>
                  <p className="editorial-company-italic serif-italic">{exp.company}</p>
                  <div className="editorial-date-line">
                    <span className="timeline-dot" aria-hidden="true" />
                    <span>{exp.duration}</span>
                  </div>
                  <div className="timeline-stem" aria-hidden="true" />
                </motion.div>

                <motion.div
                  className="editorial-timeline-right"
                  initial={{ opacity: 0, x: 48 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{ duration: 0.58, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                >
                  {exp.paragraphs.map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                </motion.div>
              </article>
            ))}
          </div>
        </motion.section>

        {/* EDUCATION (Matches Reference Twin Triangles + Left Date Stem + Right Paragraphs) */}
        <motion.section
          id="education"
          className="editorial-timeline-section"
          aria-label="Education"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.12 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="geo-mark" aria-hidden="true">
            <svg width="52" height="42" viewBox="0 0 52 42" fill="none">
              <defs>
                <linearGradient id="eduTrianglesGrad" x1="0" y1="0" x2="52" y2="42" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#ec4899" />
                  <stop offset="100%" stopColor="#a855f7" />
                </linearGradient>
              </defs>
              <polygon points="8,6 30,21 8,36" stroke="url(#eduTrianglesGrad)" strokeWidth="1.6" />
              <polygon points="22,6 44,21 22,36" stroke="url(#eduTrianglesGrad)" strokeWidth="1.6" />
            </svg>
          </div>

          <h2 className="editorial-section-heading">Education</h2>

          <div className="editorial-timeline-list">
            {PORTFOLIO_DATA.education.map((edu) => (
              <article key={edu.institution} className="editorial-timeline-row">
                <motion.div
                  className="editorial-timeline-left"
                  initial={{ opacity: 0, x: -48 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
                >
                  <h3 className="editorial-role-title">{edu.degree}</h3>
                  <p className="editorial-company-italic serif-italic">{edu.institution}</p>
                  <div className="editorial-date-line">
                    <span className="timeline-dot" aria-hidden="true" />
                    <span>{edu.duration}</span>
                  </div>
                  <div className="timeline-stem" aria-hidden="true" />
                </motion.div>

                <motion.div
                  className="editorial-timeline-right"
                  initial={{ opacity: 0, x: 48 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{ duration: 0.58, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                >
                  {edu.paragraphs.map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                </motion.div>
              </article>
            ))}
          </div>
        </motion.section>

        {/* CONTACT SECTION (Matches Reference Editorial Layout) */}
        <motion.section
          id="contact"
          className="editorial-contact-section"
          aria-label="Contact me"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.12 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="geo-mark" aria-hidden="true">
            <svg width="34" height="34" viewBox="0 0 34 34" fill="none">
              <defs>
                <linearGradient id="contactArrowGrad" x1="0" y1="34" x2="34" y2="0" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#ec4899" />
                  <stop offset="100%" stopColor="#a855f7" />
                </linearGradient>
              </defs>
              <path
                d="M7 27L27 7M27 7H11M27 7V23"
                stroke="url(#contactArrowGrad)"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <div className="contact-editorial-grid">
            <motion.div
              className="contact-left-col"
              initial={{ opacity: 0, x: -48 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
            >
              <h2 className="contact-big-title">
                It&apos;s time
                <br />
                to talk!
                <br />
                Contact me
              </h2>

              <button
                type="button"
                className="contact-email-italic serif-italic"
                onClick={copyEmail}
                title="Click to copy email"
              >
                {PORTFOLIO_DATA.profile.email}
              </button>

              <div className="contact-pills-grid">
                <a
                  href={PORTFOLIO_DATA.profile.github}
                  className="contact-chip-btn"
                  target="_blank"
                  rel="noreferrer"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.7 1.25 3.36.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a10.9 10.9 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.24 2.75.12 3.04.74.81 1.18 1.84 1.18 3.1 0 4.42-2.69 5.4-5.25 5.68.41.36.78 1.07.78 2.15 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
                  </svg>
                  GitHub
                </a>
                <a
                  href={PORTFOLIO_DATA.profile.linkedin}
                  className="contact-chip-btn"
                  target="_blank"
                  rel="noreferrer"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                  LinkedIn
                </a>
                <a
                  href={PORTFOLIO_DATA.profile.instagram}
                  className="contact-chip-btn"
                  target="_blank"
                  rel="noreferrer"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                  Instagram
                </a>
                <a href={`tel:${PORTFOLIO_DATA.profile.phone}`} className="contact-chip-btn">
                  <Phone size={14} /> {PORTFOLIO_DATA.profile.phone}
                </a>
                <span className="contact-chip-btn">
                  <MapPin size={14} /> {PORTFOLIO_DATA.profile.location}
                </span>
              </div>
            </motion.div>

            <motion.div
              className="contact-right-col"
              initial={{ opacity: 0, x: 48 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.58, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="contact-intro-copy">
                Reach out directly at{" "}
                <button
                  type="button"
                  className="inline-email-link"
                  onClick={copyEmail}
                >
                  {PORTFOLIO_DATA.profile.email}
                </button>{" "}
                or send a quick message below.
                <br />
                Open to full-time developer roles, product teams, and engineering collaborations.
              </p>

              <form className="contact-editorial-form" onSubmit={handleContactSubmit} noValidate>
                <div className="contact-two-inputs">
                  <div className="form-row">
                    <label htmlFor="sender-name">Your Name</label>
                    <input
                      id="sender-name"
                      type="text"
                      placeholder="Enter the name"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                    />
                  </div>
                  <div className="form-row">
                    <label htmlFor="sender-email">Your Email</label>
                    <input
                      id="sender-email"
                      type="email"
                      placeholder="Enter the email"
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                    />
                  </div>
                </div>

                <div className="form-row">
                  <label htmlFor="sender-phone">Contact Number (Optional)</label>
                  <input
                    id="sender-phone"
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    placeholder="9876543210"
                    value={senderPhone}
                    onChange={(e) =>
                      setSenderPhone(e.target.value.replace(/\D/g, "").slice(0, 10))
                    }
                  />
                </div>

                <div className="form-row">
                  <label htmlFor="sender-message">Your Message</label>
                  <textarea
                    id="sender-message"
                    rows={5}
                    placeholder="Share details about the role, project, or timeline..."
                    value={senderMessage}
                    onChange={(e) => setSenderMessage(e.target.value)}
                  />
                </div>

                <div>
                  <button type="submit" className="btn btn-gradient" disabled={sending}>
                    {sending ? "Sending..." : "Send Message"}
                    <ArrowRight size={16} />
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        </motion.section>
      </main>

      <footer className="footer">
        <div className="container footer-editorial">
          <div className="footer-left-col">
            <div className="footer-credits">
              <div>
                <span className="footer-label">Designed &amp; Built by</span>
                <span className="footer-value serif-italic">{PORTFOLIO_DATA.profile.name}</span>
              </div>
              <div>
                <span className="footer-label">Built with</span>
                <span className="footer-value serif-italic">
                  Next.js, TypeScript, Framer Motion
                </span>
              </div>
            </div>
            <p className="footer-note">
              © 2026 {PORTFOLIO_DATA.profile.name} •{" "}
              <span className="underline-muted">{PORTFOLIO_DATA.profile.location}</span>
            </p>
          </div>

          <a href="#" className="footer-badge-pill">
            <span>Deployed on ▲</span>
            <strong>Vercel</strong>
          </a>
        </div>
      </footer>

      {/* Mobile App Floating Bottom Navigation Dock */}
      <nav className="mobile-bottom-nav" aria-label="Mobile navigation">
        <a href="#" className="mobile-nav-item">
          <Home size={18} />
          <span>Home</span>
        </a>
        <a href="#skills" className="mobile-nav-item">
          <Layers size={18} />
          <span>Skills</span>
        </a>
        <a href="#projects" className="mobile-nav-item">
          <FolderGit2 size={18} />
          <span>Projects</span>
        </a>
        <a href="#experience" className="mobile-nav-item">
          <Briefcase size={18} />
          <span>Work</span>
        </a>
        <a href="#contact" className="mobile-nav-item">
          <MessageSquare size={18} />
          <span>Contact</span>
        </a>
      </nav>

      {/* Command Palette */}
      {cmdOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setCmdOpen(false);
          }}
        >
          <div className="cmd-panel">
            <input
              type="text"
              autoFocus
              className="cmd-input"
              placeholder="Jump to section, filter by skill (Redis, Docker...), or toggle theme..."
              value={cmdQuery}
              onChange={(e) => setCmdQuery(e.target.value)}
            />
            <div className="cmd-list">
              {commandActions.map((cmd) => (
                <button
                  key={cmd.id}
                  type="button"
                  className="cmd-item"
                  onClick={() => {
                    cmd.run();
                    setCmdOpen(false);
                  }}
                >
                  <strong>{cmd.label}</strong>
                  <span>{cmd.hint}</span>
                </button>
              ))}
              {commandActions.length === 0 && (
                <p className="card-text" style={{ padding: "0.5rem" }}>
                  No matching action found.
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div className="toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </MotionConfig>
  );
}
