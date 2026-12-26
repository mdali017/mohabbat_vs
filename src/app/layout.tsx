import type { Metadata, Viewport } from "next";
import { Instrument_Sans, JetBrains_Mono } from "next/font/google";
import { getProfile } from "@/lib/data";
import { SITE_URL } from "@/lib/env";
import { clip } from "@/lib/seo";
import "./globals.css";

const instrument = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument", display: "swap" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap" });

export async function generateMetadata(): Promise<Metadata> {
  const profile = await getProfile();
  const title = `${profile.name} | ${profile.role} in ${profile.location}`;
  const description = clip(profile.intro);
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: title, template: `%s | ${profile.name}` },
    description,
    applicationName: profile.name,
    authors: [{ name: profile.name, url: SITE_URL }],
    creator: profile.name,
    openGraph: { type: "website", siteName: profile.name, locale: "en_US", title, description, url: "/" },
    twitter: { card: "summary_large_image", title, description },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
    },
    verification: { google: process.env.GOOGLE_SITE_VERIFICATION || undefined },
  };
}

export const viewport: Viewport = { themeColor: "#12131b" };

// Runs before the first paint, so the chosen theme never flashes. Night is the default.
const themeScript = `(function(){var t;try{t=localStorage.getItem("theme")}catch(e){}
document.documentElement.dataset.theme=t==="day"?"day":"night"})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${instrument.variable} ${jetbrains.variable}`} suppressHydrationWarning data-scroll-behavior="smooth">
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-sans">{children}</body>
    </html>
  );
}
