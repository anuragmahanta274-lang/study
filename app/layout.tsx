import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Study Hub – Learn, Grow, Succeed",
  description:
    "Study Hub is your all-in-one platform for learning, resources, and productivity. Access notes, tools, and content to boost your study experience and achieve your goals.",
};

import Navbar from "./components/Navbar";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-gradient-to-br from-indigo-900 via-purple-900 to-black text-white selection:bg-purple-500/30">
        <Navbar />
        <div className="flex-grow relative overflow-hidden">
          {children}
        </div>
      </body>
    </html>
  );
}
