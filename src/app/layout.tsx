import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
const plusJakarta=localFont({src:"./jakarta.woff2",weight:"200 800",variable:"--font-sans"});
const instrumentSerif=localFont({src:[{path:"./italic.woff2",style:"italic"},{path:"./serif.woff2",style:"normal"}],variable:"--font-serif"});
const jetbrainsMono=localFont({src:"./mono.woff2",variable:"--font-mono"});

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
      lang="en" suppressHydrationWarning
      className={`${plusJakarta.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <head><script dangerouslySetInnerHTML={{__html:"try{document.documentElement.dataset.theme=localStorage.theme||'light'}catch{}"}} /></head>
      <body className="bg-[var(--bg)] text-[var(--ink)] font-sans antialiased selection:bg-[var(--accent)] selection:text-white overflow-x-clip">
        {children}
      </body>
    </html>
  );
}
