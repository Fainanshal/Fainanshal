import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import GlobalChrome from "@/components/GlobalChrome";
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
  title: "Fainanshal | AI Fintech Infrastructure for Founders",
  description:
    "Fainanshal handles compliance, accounting, operations, and growth infrastructure so founders can focus on building great companies.",
};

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
      <body className="min-h-full bg-white text-slate-950">
        <GlobalChrome>{children}</GlobalChrome>
      </body>
    </html>
  );
}
