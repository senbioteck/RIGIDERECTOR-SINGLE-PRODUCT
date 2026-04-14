import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "RIGIDERECTOR | Natural Herbal Health Supplement",
  description:
    "Support your body's natural defenses with RIGIDERECTOR, a premium herbal health supplement formulated with powerful natural ingredients for optimal wellness.",
  keywords: [
    "herbal supplement",
    "natural health",
    "wellness",
    "immune support",
    "herbal health",
  ],
  openGraph: {
    title: "RIGIDERECTOR | Natural Herbal Health Supplement",
    description:
      "Support your body's natural defenses with RIGIDERECTOR, a premium herbal health supplement.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "RIGIDERECTOR | Natural Herbal Health Supplement",
    description:
      "Support your body's natural defenses with RIGIDERECTOR, a premium herbal health supplement.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} font-sans antialiased min-h-screen flex flex-col`}
      >
        {children}
      </body>
    </html>
  );
}
