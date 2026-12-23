import type { Metadata } from "next";
import {
  Plus_Jakarta_Sans,
  Instrument_Serif,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "Hayat Mossa — Social Media Manager, Real Estate Content & Remote Operations",
  description:
    "Unified portfolio of Hayat Mossa, based in Saudi Arabia. Specializing in social media management, real estate content writing, virtual property operations, visual campaigns, and clinical care coordination for 100% remote opportunities.",
  openGraph: {
    title:
      "Hayat Mossa — Social Media Manager, Real Estate Content & Remote Operations",
    description:
      "Remote-ready creative strategist combining social media management, real estate writing & operations, visual design, and clinical care communication.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body className="bg-[var(--bg)] text-[var(--ink)] font-sans antialiased selection:bg-[var(--accent)] selection:text-white overflow-x-clip">
        {children}
      </body>
    </html>
  );
}
