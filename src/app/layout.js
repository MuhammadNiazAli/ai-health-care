"use client"; 

import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import Navbar from "../components/common/navbar";
import Footer from "../components/common/footer";

import { usePathname } from "next/navigation";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({ children }) {
  const pathname = usePathname();

  
  const hiddenPaths = ["/chat", "/article"];
  const showNavbar = !hiddenPaths.includes(pathname);

  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {showNavbar && <Navbar />}
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
