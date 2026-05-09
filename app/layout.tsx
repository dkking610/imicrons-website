import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap"
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "imicrons Software Internship Program in Krishnankovil",
  description:
    "Join imicrons in Krishnankovil for job-oriented software internships with 1 to 6 months of practical training, real industry projects, mentorship, portfolio building, and placement support.",
  keywords: [
    "imicrons",
    "software internship",
    "Krishnankovil internship",
    "full stack development internship",
    "data science internship",
    "software training Tamil Nadu"
  ],
  alternates: {
    canonical: "/"
  },
  openGraph: {
    title: "imicrons Software Internship Program",
    description:
      "Practical, job-oriented software internships in Full Stack, Data Science, Cloud, Cyber Security, AI/ML, DevOps, Mobile App Development, UI/UX, Testing, Blockchain, IoT, and RPA.",
    type: "website",
    url: "/",
    siteName: "imicrons",
    images: [
      {
        url: "/brand/imicrons-logo.svg",
        width: 276,
        height: 82,
        alt: "imicrons primary logo"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "imicrons Software Internship Program",
    description: "Job-oriented software internships with practical training and real industry projects."
  },
  icons: {
    icon: "/favicon.svg"
  }
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: "imicrons",
  description: "Job-oriented software internship programs with practical training and real industry projects.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Krishnankovil",
    addressRegion: "Tamil Nadu",
    addressCountry: "IN"
  },
  telephone: "+919524888294",
  areaServed: "Tamil Nadu"
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable}`}>
      <body className="font-sans">
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </body>
    </html>
  );
}
