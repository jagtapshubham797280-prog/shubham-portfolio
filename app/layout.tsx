import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Shubham Jagtap — Brand & Digital Marketing",
  description:
    "Performance marketing professional crafting brands that connect meaning with feeling. Specializing in SEO, social media, performance marketing, and brand strategy for startups and SaaS companies.",
  keywords: [
    "digital marketing",
    "brand strategy",
    "SEO",
    "performance marketing",
    "social media marketing",
    "Shubham Jagtap",
    "Pune",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${outfit.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
