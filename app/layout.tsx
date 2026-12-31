import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/source-sans-3";
import "./globals.css";

import { MotionProvider } from "@/components/motion";
import { links } from "@/lib/data";
import { siteUrl } from "@/lib/site";

const name = "Sathiya Vasudevan";

const title = `${name} | Data Science Student, Data Analyst & Python Developer`;

const description =
  "Explore Sathiya Vasudevan's portfolio featuring Python, SQL, Data Analytics, Data Visualization, Machine Learning and software development projects.";

const socialImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `${name} - Data Science and Python Developer Portfolio`,
};

const personSchema = {
  "@type": "Person",
  "@id": `${siteUrl.href}#person`,
  name,
  url: siteUrl.href,
  image: new URL("/opengraph-image", siteUrl).href,
  description,
  jobTitle: "Data Science Student & Python Developer",
  knowsAbout: [
    "Data Science",
    "Python Programming",
    "SQL",
    "Data Analytics",
    "Power BI",
    "Business Intelligence",
    "Data Visualization",
    "Machine Learning",
    "Natural Language Processing",
    "React",
    "Next.js",
    "TypeScript",
  ],
  sameAs: [links.github, links.linkedin],
};

const profilePageSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  dateModified: "2026-12-31T00:00:00.000Z",
  mainEntity: personSchema,
};

export const metadata: Metadata = {
  metadataBase: siteUrl,

  title: {
    default: title,
    template: `%s | ${name}`,
  },

  description,

  applicationName: `${name} Portfolio`,

  authors: [{ name }],
  creator: name,
  publisher: name,

  alternates: {
    canonical: "/",
  },

  keywords: [
    "Sathiya Vasudevan",
    "Sathiya Vasudevan Portfolio",
    "Sathiya Vasudevan Data Science",
    "Data Analyst Portfolio",
    "Data Science Student",
    "Python Developer",
    "SQL Developer",
    "Data Analytics",
    "Data Visualization",
    "Power BI",
    "Business Intelligence",
    "Machine Learning",
    "Natural Language Processing",
    "Excel Data Analysis",
    "PMIST Data Science",
    "Data Analyst Thanjavur",
    "Tech Vaseegrah Internship",
  ],

  openGraph: {
    type: "website",
    title,
    description,
    url: siteUrl.href,
    siteName: `${name} Portfolio`,
    locale: "en_IN",
    images: [socialImage],
  },

  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [socialImage.url],
  },

  verification: {
    google: "RMwxwmG0bhISB77wNZYqyIjaQZPqvgZACfHYfI7IyNE",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <noscript>
          <style>
            {`[data-reveal]{opacity:1!important;transform:none!important}`}
          </style>
        </noscript>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(profilePageSchema).replace(/</g, "\\u003c"),
          }}
        />

        <a href="#main" className="skip-link">
          Skip to content
        </a>

        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
