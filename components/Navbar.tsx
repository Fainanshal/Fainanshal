"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, Sparkles, X } from "lucide-react";
import { useState } from "react";
import { MotionDiv } from "@/components/motion";

const navItems = [
  { label: "Home", href: "/" },
  { label: "For Founders", href: "/#founder-journey" },
  { label: "For Businesses", href: "/#business-support" },
  { label: "Funding", href: "/#startup-funding" },
  { label: "Professionals", href: "/professionals" },
  { label: "Resources", href: "/resources" },
  { label: "About", href: "/about" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/30 bg-white/70 backdrop-blur-2xl">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/fainanshal-logo.png"
            alt="Fainanshal logo"
            width={44}
            height={44}
            className="h-11 w-11 rounded-2xl object-cover shadow-lg shadow-blue-600/15"
            priority
          />
          <span className="text-xl font-semibold tracking-tight">Fainanshal</span>
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-600 transition hover:text-[#2952FF]"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/contact"
            className="px-4 py-2 text-sm font-semibold text-slate-700 transition hover:text-[#2952FF]"
          >
            Login
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-[#2952FF] px-5 py-2.5 text-sm font-semibold text-white shadow-xl shadow-blue-600/25 transition hover:-translate-y-0.5 hover:bg-indigo-600"
          >
            <Sparkles className="h-4 w-4" />
            Find Professionals
          </Link>
        </div>

        <button
          aria-label="Toggle navigation"
          onClick={() => setOpen((value) => !value)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-900 shadow-sm lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open ? (
        <MotionDiv
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="border-t border-slate-200 bg-white px-5 py-5 shadow-2xl lg:hidden"
        >
          <div className="mx-auto grid max-w-7xl gap-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-blue-50 hover:text-[#2952FF]"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-3 grid grid-cols-2 gap-3">
              <Link
                href="/contact"
                className="rounded-full border border-slate-200 px-4 py-3 text-center text-sm font-semibold"
              >
                Login
              </Link>
              <Link
                href="/contact"
                className="rounded-full bg-[#2952FF] px-4 py-3 text-center text-sm font-semibold text-white"
              >
                Find Professionals
              </Link>
            </div>
          </div>
        </MotionDiv>
      ) : null}
    </header>
  );
}
