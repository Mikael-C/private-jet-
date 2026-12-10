import type { Metadata, Viewport } from "next";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/500-italic.css";
import "@fontsource-variable/jost/wght.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "./globals.css";
import "./orbaero.css";
import SiteHeader from "@/components/orbaero/SiteHeader";
import SiteFooter from "@/components/orbaero/SiteFooter";

export const metadata: Metadata = {
  title: "OrbAero — Private charter. Let's Fly.",
  description:
    "Private jet charter across Africa, the Middle East, Europe and the Americas. A person answers every message, finds the right aircraft from vetted operators, and looks after every detail until you land.",
  keywords: ["OrbAero", "private jet charter", "private aviation", "Lagos private jet", "Abuja Dubai charter", "business jet", "charter Curator"],
  openGraph: {
    title: "OrbAero — Let's Fly.",
    description: "A human touch on every message. Precision behind every flight.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#131D2E",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Marks that JavaScript runs, so scroll reveals can start hidden (content stays visible without it) */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="font-sans antialiased bg-white text-gray-900">
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
