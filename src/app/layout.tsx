import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Chatbot from "@/components/ui/Chatbot";

export const metadata: Metadata = {
  title: "Orbelo | Private Aviation — Elevated Travel, Defined by You",
  description:
    "Bespoke private jet charter, shaped around you. Travel on your terms with transparent pricing, verified operators, and seamless global flight coordination. Orbelo Private Aviation.",
  keywords: [
    "Orbelo",
    "Orbelo Private Aviation",
    "private jet charter",
    "private aviation",
    "business jet",
    "luxury aviation",
    "private flight booking",
    "empty legs",
  ],
  openGraph: {
    title: "Orbelo | Elevated Private Aviation",
    description: "Your time. Your destination. Your private sky. Elevated private aviation, defined by you.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className="font-sans antialiased bg-white text-gray-900"
      >
        <Navbar />
        <main>{children}</main>
        <Footer />
        <Chatbot />
      </body>
    </html>
  );
}
