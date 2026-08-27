import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeScript } from "./components/ThemeScript";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { experience } from "./data/experience";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nadim Mahmud Chifat — Fullstack Developer",
  description: "Portfolio of Nadim Mahmud Chifat, Fullstack Developer.",
};

const baseNavItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Skills", href: "/skills" },
  { label: "Education", href: "/education" },
  { label: "Projects", href: "/projects" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const navItems =
    experience.length > 0
      ? [
          ...baseNavItems.slice(0, 4),
          { label: "Experience", href: "/experience" },
          ...baseNavItems.slice(4),
        ]
      : baseNavItems;

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <ThemeScript />
      </head>
      <body className="min-h-full flex flex-col">
        <Navbar navItems={navItems} />
        <main className="flex flex-1 flex-col">{children}</main>
        <Footer navItems={navItems} />
      </body>
    </html>
  );
}
