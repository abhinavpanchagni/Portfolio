import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Welcome } from "@/components/Welcome";
import { ScrollGuide } from "@/components/ScrollGuide";
import { MotionLayer } from "@/components/MotionLayer";
import { Starfield } from "@/components/Starfield";
import { profile } from "@/data/portfolio";
import { siteUrl } from "@/lib/site-url";
import "./globals.css";
import "./space-theme.css";

const sans = localFont({
  src: "../node_modules/@fontsource/space-grotesk/files/space-grotesk-latin-400-normal.woff2",
  variable: "--font-sans",
  weight: "400",
  display: "swap",
});
const serif = localFont({
  src: "../node_modules/@fontsource/chakra-petch/files/chakra-petch-latin-600-normal.woff2",
  variable: "--font-serif",
  weight: "600",
  display: "swap",
});
const mono = localFont({
  src: "../node_modules/@fontsource/space-mono/files/space-mono-latin-400-normal.woff2",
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
  themeColor: "#020304",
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
        <Welcome />
        <Starfield />
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header />
        {children}
        <Footer />
        <MotionLayer />
        <ScrollGuide />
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
