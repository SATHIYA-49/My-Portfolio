import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/source-sans-3";
import "./globals.css";
import { MotionProvider } from "@/components/motion";
import { links } from "@/lib/data";
import { siteUrl } from "@/lib/site";

const name = "Sathiya Vasudevan";
const title = `${name} | M.Sc. Data Science Student & Data Enthusiast`;
const description =
  "M.Sc. Data Science student at PMIST with experience in Python, SQL, Power BI, data analytics, and business reporting, and interests in machine learning.";
const socialImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `${name}, M.Sc. Data Science Student and Data Enthusiast`,
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name,
  url: siteUrl.href,
  jobTitle: "M.Sc. Data Science Student & Data Enthusiast",
  address: {
    "@type": "PostalAddress",
    addressRegion: "Tamil Nadu",
    addressCountry: "IN",
  },
  knowsAbout: [
    "Python",
    "SQL",
    "Data Science",
    "Data Analytics",
    "Power BI",
    "Business Intelligence",
    "Data Visualization",
    "Machine Learning",
    "React",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
  ],
  sameAs: [links.github, links.linkedin],
};

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: title,
    template: `%s | ${name} | M.Sc. Data Science Student`,
  },
  description,
  alternates: { canonical: "/" },
  applicationName: `${name} Portfolio`,
  authors: [{ name }],
  creator: name,
  keywords: [name, "data science", "data analytics", "Python", "portfolio"],
  openGraph: {
    type: "website",
    title,
    description,
    url: "/",
    siteName: name,
    locale: "en_IN",
    images: [socialImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [socialImage],
  },
  verification: {
    google: "RMwxwmG0bhISB77wNZYqyIjaQZPqvgZACfHYfI7IyNE",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
  colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personSchema).replace(/</g, "\\u003c"),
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