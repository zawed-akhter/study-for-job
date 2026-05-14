import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar"; // relative path windows ke liye best hai

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SkillGro | Grow Your Skills",
  description: "Advanced learning platform with AI Tutor",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navbar />
        <main className="min-h-screen">{children}</main>
      </body>
    </html>
  );
}