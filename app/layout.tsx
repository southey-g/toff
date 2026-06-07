import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { FadeUpObserver } from "@/components/FadeUpObserver";
import { SiteHeader } from "@/components/SiteHeader";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-inter",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-cormorant",
});

export const metadata: Metadata = {
  title: "Toff Trading Trust | Entrepreneurship Redefined",
  description:
    "Toff Trading Trust invests in ideas, people, and possibilities to create lasting impact through innovation and purpose.",
  icons: {
    icon: "/assets/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${cormorant.variable}`}>
      <body className={inter.className}>
        <SiteHeader />
        {children}
        <FadeUpObserver />
      </body>
    </html>
  );
}
