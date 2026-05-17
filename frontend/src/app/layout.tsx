"use client";

import React, { useEffect, useState } from "react";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar"; // Aapka existing relative path
import Footer from "../components/Footer"; // Naya component jo humne alag se banaya

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const [cartCount, setCartCount] = useState(0);

  // Cart count ko automatic update karne ka logic
  const updateCartCount = () => {
    if (typeof window !== "undefined") {
      const existingCart = JSON.parse(localStorage.getItem("cart") || "[]");
      setCartCount(existingCart.length);
    }
  };

  useEffect(() => {
    updateCartCount();
    // Custom trigger aur localStorage updates dono ko sunne ke liye
    window.addEventListener("storage", updateCartCount);
    return () => window.removeEventListener("storage", updateCartCount);
  }, []);

  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen bg-white flex flex-col justify-between antialiased`}>
        
        {/* GLOBAL NAVBAR */}
        <Navbar />

        {/* CORE CENTRAL PAGE CONTENT WRAPPER */}
        <main className="w-full flex-grow pt-20">
          {children}
        </main>

        {/* GLOBAL SEPARATED FOOTER (image_c356d6.png Style) */}
        <Footer />

      </body>
    </html>
  );
}