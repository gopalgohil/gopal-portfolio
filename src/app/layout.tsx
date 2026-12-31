import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#08080a" },
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
  ],
};

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://gopalgohil-dev.vercel.app");

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Gopal Gohil — Full-Stack Web & Mobile Developer | Gopal.dev",
    template: "%s | Gopal Gohil",
  },
  description:
    "Gopal Gohil (Gopal Umeshbhai Gohil) is a Full-Stack Web & Mobile Developer from Vadodara, India, open to full-time roles. Completed a 6-month Full-Stack Developer Internship at Digiflux Technologies Pvt. Ltd., pursuing MCA at Sigma University (2025–2027) after BCA from MSU (2022–2025), and built Cravingza, Retro-Flow, and SpendWise using React.js, Next.js, React Native, Node.js, Express.js, MongoDB, Redis, and Docker.",
  keywords: [
    "Gopal",
    "Gopal developer",
    "Gopal portfolio",
    "Gopal Vadodara",
    "Gopal Gohil",
    "Who is Gopal Gohil",
    "Gopal Umeshbhai Gohil",
    "Gopal.dev",
    "gopalgohil",
    "Gopal Gohil LinkedIn",
    "Gopal Gohil GitHub",
    "Gopal Gohil Vadodara",
    "Gopal Gohil Full Stack Developer",
    "Gopal Gohil Sigma University",
    "Gopal Gohil MSU",
    "Gopal Gohil Digiflux",
    "Next.js Developer Vadodara",
    "React Native Developer Vadodara",
  ],
  authors: [
    { name: "Gopal Gohil", url: "https://www.linkedin.com/in/gopal-gohil-650606278/" },
    { name: "Gopal Gohil", url: "https://github.com/gopalgohil" },
  ],
  creator: "Gopal Gohil",
  publisher: "Gopal Gohil",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "profile",
    firstName: "Gopal",
    lastName: "Gohil",
    username: "gopalgohil",
    title: "Gopal Gohil — Full-Stack Web & Mobile Developer | Gopal.dev",
    description:
      "Official portfolio of Gopal Gohil (Gopal Umeshbhai Gohil) from Vadodara, India — MCA at Sigma University, BCA from MSU, ex-Full-Stack Intern at Digiflux Technologies Pvt. Ltd. Built Cravingza, Retro-Flow & SpendWise.",
    url: SITE_URL,
    siteName: "Gopal Gohil — Gopal.dev",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gopal Gohil — Full-Stack Web & Mobile Developer",
    description:
      "Official portfolio of Gopal Gohil — React.js, Next.js, React Native, NativeWind, Node.js, Express.js, MongoDB, Redis & Docker.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
};

const structuredDataGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Gopal Gohil — Gopal.dev",
      alternateName: ["Gopal", "Gopal Gohil Portfolio", "Gopal.dev"],
      description:
        "Official developer portfolio of Gopal Gohil (Gopal Umeshbhai Gohil) from Vadodara, Gujarat, India.",
      inLanguage: "en-IN",
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profilepage`,
      url: SITE_URL,
      name: "Gopal Gohil — Full-Stack Web & Mobile Developer",
      dateCreated: "2026-12-21T00:00:00+05:30",
      dateModified: "2026-12-31T00:00:00+05:30",
      mainEntity: { "@id": `${SITE_URL}/#person` },
      isPartOf: { "@id": `${SITE_URL}/#website` },
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Gopal Gohil",
      givenName: "Gopal",
      additionalName: "Umeshbhai",
      familyName: "Gohil",
      alternateName: [
        "Gopal",
        "Gopal Umeshbhai Gohil",
        "Gopal.dev",
        "gopalgohil",
      ],
      url: SITE_URL,
      image: `${SITE_URL}/opengraph-image`,
      email: "mailto:gopalgohel249@gmail.com",
      jobTitle: "Full-Stack Web & Mobile Developer",
      hasOccupation: {
        "@type": "Occupation",
        name: "Full-Stack Web & Mobile Developer",
        skills:
          "React.js, Next.js, React Native, NativeWind, Node.js, Express.js, MongoDB, Redis, Docker, TypeScript, JavaScript, Tailwind CSS, PHP",
      },
      description:
        "Gopal Gohil (Gopal Umeshbhai Gohil) is a Full-Stack Web & Mobile Developer based in Vadodara, Gujarat, India, open to full-time roles. He completed a 6-month Full-Stack Developer Internship at Digiflux Technologies Pvt. Ltd. and prior Frontend internships at Technobits Pvt. Ltd. and Evol Technobits Digital Pvt. Ltd. He holds a BCA from The Maharaja Sayajirao University (2022–2025) and is pursuing MCA at Sigma University (2025–2027).",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Vadodara",
        addressRegion: "Gujarat",
        addressCountry: "IN",
      },
      knowsLanguage: ["English", "Hindi", "Gujarati"],
      alumniOf: [
        {
          "@type": "CollegeOrUniversity",
          name: "Sigma University",
          address: "Vadodara, Gujarat, India",
        },
        {
          "@type": "CollegeOrUniversity",
          name: "The Maharaja Sayajirao University of Baroda",
          address: "Vadodara, Gujarat, India",
        },
      ],
      knowsAbout: [
        "React.js",
        "Next.js",
        "React Native",
        "NativeWind",
        "Node.js",
        "Express.js",
        "MongoDB",
        "PostgreSQL",
        "Prisma ORM",
        "Redis",
        "Docker",
        "TypeScript",
        "JavaScript",
        "PHP",
        "Tailwind CSS",
        "REST APIs",
      ],
      sameAs: [
        "https://www.linkedin.com/in/gopal-gohil-650606278/",
        "https://github.com/gopalgohil",
        "https://www.instagram.com/__gopal12/",
        "https://cravingza.vercel.app/",
        "https://retro.digiflux.click/login",
        "https://expense-tracker-omega-one-84.vercel.app/dashboard",
      ],
    },
    {
      "@type": "ItemList",
      "@id": `${SITE_URL}/#projects`,
      name: "Featured Projects by Gopal Gohil",
      itemListElement: [
        {
          "@type": "SoftwareApplication",
          position: 1,
          name: "Cravingza — Full-Stack Food Ordering Platform",
          applicationCategory: "WebApplication",
          operatingSystem: "Web, Android, iOS",
          url: "https://cravingza.vercel.app/",
          author: { "@id": `${SITE_URL}/#person` },
          description:
            "Multi-role food ordering platform with Customer, Restaurant Admin, and Super Admin dashboards, Razorpay payments, Firebase Google Sign-In, and Cloudinary.",
        },
        {
          "@type": "SoftwareApplication",
          position: 2,
          name: "Retro-Flow — Project Management Application",
          applicationCategory: "BusinessApplication",
          operatingSystem: "Web",
          url: "https://retro.digiflux.click/login",
          author: { "@id": `${SITE_URL}/#person` },
          description:
            "Full-stack project and sprint management application using Next.js, React.js, Express.js, Node.js, MongoDB Atlas, RBAC, Firebase Auth, and Brevo email notifications.",
        },
        {
          "@type": "SoftwareApplication",
          position: 3,
          name: "SpendWise — Full-Stack Expense Tracker",
          applicationCategory: "FinanceApplication",
          operatingSystem: "Web",
          url: "https://expense-tracker-omega-one-84.vercel.app/dashboard",
          author: { "@id": `${SITE_URL}/#person` },
          description:
            "MERN full-stack expense and budget tracker with Firebase Authentication, JWT security, Nodemailer OTP verification, and analytics dashboard.",
        },
        {
          "@type": "SoftwareApplication",
          position: 4,
          name: "Performance Appraisal — Employee Performance Management",
          applicationCategory: "BusinessApplication",
          operatingSystem: "Web",
          url: "https://github.com/gopalgohil",
          author: { "@id": `${SITE_URL}/#person` },
          description:
            "Full-stack employee performance appraisal platform using React.js, Node.js, Express.js, PostgreSQL, Prisma ORM, Redis, and RBAC.",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "Who is Gopal Gohil?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Gopal Gohil (Gopal Umeshbhai Gohil) is a Full-Stack Web and Mobile Developer from Vadodara, Gujarat, India. He completed a 6-month Full-Stack Developer internship at Digiflux Technologies Pvt. Ltd., holds a BCA from The Maharaja Sayajirao University of Baroda, and is pursuing his MCA at Sigma University (2025–2027).",
          },
        },
        {
          "@type": "Question",
          name: "What skills and projects does Gopal Gohil have?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Gopal Gohil works with React.js, Next.js, React Native, NativeWind, Node.js, Express.js, PostgreSQL, Prisma ORM, MongoDB, Redis, Docker, TypeScript, and Tailwind CSS. His featured projects include Cravingza (food ordering platform), Retro-Flow (sprint and project management app), SpendWise (expense tracker), and Performance Appraisal (employee management system).",
          },
        },
        {
          "@type": "Question",
          name: "Where can I find Gopal Gohil's LinkedIn, GitHub, and resume?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Gopal Gohil's official portfolio is at https://gopalgohil-dev.vercel.app/, LinkedIn at https://www.linkedin.com/in/gopal-gohil-650606278/, GitHub at https://github.com/gopalgohil, and resume PDF at https://gopalgohil-dev.vercel.app/Gopal_Gohil_Resume.pdf.",
          },
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("portfolio-theme");if(t==="light"||t==="dark"){document.documentElement.setAttribute("data-theme",t);}}catch(e){}})();`,
          }}
        />
        <link rel="me" href="https://www.linkedin.com/in/gopal-gohil-650606278/" />
        <link rel="me" href="https://github.com/gopalgohil" />
        <link rel="me" href="https://www.instagram.com/__gopal12/" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
        />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredDataGraph) }}
        />
        {children}
      </body>
    </html>
  );
}
