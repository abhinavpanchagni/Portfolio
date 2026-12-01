import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MotionLayer } from "@/components/MotionLayer";
import { profile } from "@/data/portfolio";
import { siteUrl } from "@/lib/site-url";
import "./globals.css";

const sans = localFont({
  src: "../node_modules/geist/dist/fonts/geist-sans/Geist-Variable.woff2",
  variable: "--font-sans",
  weight: "100 900",
  display: "swap",
});
const serif = localFont({
  src: "../node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff2",
  variable: "--font-serif",
  weight: "400",
  style: "italic",
  display: "swap",
});
const mono = localFont({
  src: "../node_modules/geist/dist/fonts/geist-mono/GeistMono-Regular.woff2",
  variable: "--font-mono",
  weight: "400",
  display: "swap",
  preload: false,
});
const title = profile.name + " — Software Engineering & AI";
const description =
  "Computer Science student exploring backend engineering, artificial intelligence, and intelligent software systems. Explore selected projects, technical expertise, and achievements.";
export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: { default: title, template: "%s — " + profile.name },
  description,
  authors: [{ name: profile.name }],
  openGraph: {
    type: "website",
    title,
    description,
    siteName: profile.name,
    images: [
      { url: "/social-preview.png", width: 1200, height: 630, alt: title },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/social-preview.png"],
  },
};
export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#090b10",
};
const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  email: "mailto:" + profile.email,
  sameAs: [profile.github],
  url: siteUrl.href,
  homeLocation: { "@type": "Place", name: profile.location },
  knowsAbout: profile.focus,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={[sans.variable, serif.variable, mono.variable].join(" ")}
    >
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header />
        {children}
        <Footer />
        <MotionLayer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(person).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
