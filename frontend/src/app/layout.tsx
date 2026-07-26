/**
 * CS CAMPUS — Root Layout
 * App shell with font loading and global styles
 */
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "@/styles/globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Cse Campus — Level Up. Get Placed.",
  description:
    "Gamified learning platform for campus placement preparation with XP, quests, and leaderboards.",
  keywords: ["learning", "placement", "gamification", "coding", "DSA"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`dark ${inter.variable}`}>
      <body className={`${inter.className} bg-[#0a0a1a] text-slate-200 antialiased`}>
        {children}
      </body>
    </html>
  );
}
