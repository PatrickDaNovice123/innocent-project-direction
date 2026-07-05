import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";
import { AgeGate } from "@/components/layout/AgeGate";
import { Footer } from "@/components/layout/Footer";
import { SiteNav } from "@/components/layout/SiteNav";

const dmSans = DM_Sans({ variable: "--font-dm-sans", subsets: ["latin"] });
const cormorant = Cormorant_Garamond({ variable: "--font-cormorant", subsets: ["latin"], weight: ["400", "500", "600", "700"] });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://ritual-flow.example"),
  title: {
    default: "Ritual Flow | Yoga, Cannabis Education, and Personalized Rituals",
    template: "%s | Ritual Flow",
  },
  description: "A sommelier-style wellness platform pairing yoga flows, breathwork, cannabis education, playlists, and journal prompts.",
  openGraph: {
    title: "Ritual Flow",
    description: "Personalized yoga and cannabis education rituals for mindful adults.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${cormorant.variable}`}>
      <body>
        <AgeGate />
        <SiteNav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
