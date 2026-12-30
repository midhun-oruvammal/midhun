import type { Metadata, Viewport } from "next";
import { Anybody, Instrument_Sans } from "next/font/google";
import { me } from "@/lib/data";
import "./globals.css";

const display = Anybody({ subsets: ["latin"], axes: ["wdth"], variable: "--font-display" });
const text = Instrument_Sans({ subsets: ["latin"], variable: "--font-text" });

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const title = "Midhun O | GenAI and full-stack engineer";

export const metadata: Metadata = {
  metadataBase: new URL(host ? `https://${host}` : "http://localhost:3000"),
  title: { default: title, template: "%s | Midhun O" },
  description: me.summary,
  openGraph: { title, description: me.summary, type: "website" },
  verification: { google: "8SoBCHAJHyIqVSMIlVqNgHGAS3mUSJclsdn-YySuTwc" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#005a5f" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable}`} data-scroll-behavior="smooth">
      <body>
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
