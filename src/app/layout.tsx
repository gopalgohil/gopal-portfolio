import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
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
    "Gopal Gohil (Gopal Umeshbhai Gohil) is a Full-Stack Web & Mobile Developer from Vadodara, India, open to full-time roles. Completed a 6-month Full-Stack Developer Internship at Digiflux Technologies Pvt. Ltd., pursuing MCA at Sigma University, and skilled in React.js, Next.js, React Native, NativeWind, Node.js, Express.js, MongoDB, Redis, and Docker.",
  keywords: [
    "Gopal Gohil",
    "Who is Gopal Gohil",
    "Gopal Umeshbhai Gohil",
    "Gopal.dev",
    "Gopal Gohil Vadodara",
    "Gopal Gohil Full Stack Developer",
    "Gopal Gohil Sigma University",
    "Gopal Gohil Digiflux",
    "Next.js Developer Vadodara",
    "React Native Developer Vadodara",
  ],
  authors: [{ name: "Gopal Gohil", url: "https://github.com/gopalgohil" }],
  creator: "Gopal Gohil",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "profile",
    firstName: "Gopal",
    lastName: "Gohil",
    username: "gopalgohil",
    title: "Gopal Gohil — Full-Stack Web & Mobile Developer",
    description:
      "Portfolio of Gopal Gohil (Gopal Umeshbhai Gohil) from Vadodara, India — MCA at Sigma University & Full-Stack Developer Intern at Digiflux Technologies Pvt. Ltd.",
    url: SITE_URL,
    siteName: "Gopal.dev Portfolio",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gopal Gohil — Full-Stack Web & Mobile Developer",
    description:
      "Portfolio of Gopal Gohil — React.js, Next.js, React Native, Node.js, Express.js, MongoDB, Redis & Docker.",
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

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Gopal Gohil",
  alternateName: ["Gopal Umeshbhai Gohil", "Gopal.dev"],
  url: SITE_URL,
  email: "mailto:gopalgohel249@gmail.com",
  jobTitle: "Full-Stack Web & Mobile Developer",
  description:
    "Full-Stack Web & Mobile Developer from Vadodara, India, open to full-time roles. Completed a 6-month Full-Stack Developer Internship at Digiflux Technologies Pvt. Ltd. while pursuing MCA at Sigma University.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Vadodara",
    addressRegion: "Gujarat",
    addressCountry: "IN",
  },
  worksFor: {
    "@type": "Organization",
    name: "Digiflux Technologies Pvt. Ltd.",
  },
  alumniOf: [
    {
      "@type": "CollegeOrUniversity",
      name: "Sigma University",
    },
    {
      "@type": "CollegeOrUniversity",
      name: "The Maharaja Sayajirao University",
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
    "Redis",
    "Docker",
    "TypeScript",
    "JavaScript",
    "PHP",
    "Tailwind CSS",
  ],
  sameAs: [
    "https://github.com/gopalgohil",
    "https://www.linkedin.com/in/gopal-gohil-650606278/",
    "https://www.instagram.com/__gopal12/",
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
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
