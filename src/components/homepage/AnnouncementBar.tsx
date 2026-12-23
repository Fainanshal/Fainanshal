"use client";

import Link from "next/link";
import { ArrowRight, Sparkles, X } from "lucide-react";
import { useState } from "react";

export default function AnnouncementBar() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <aside
      aria-label="Announcement"
      className="relative border-b border-blue-100 bg-gradient-to-r from-blue-50 via-white to-indigo-50 px-5 py-5 sm:px-6 lg:px-8"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-4 pr-9 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:pr-12">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#2952FF]/10 text-[#2952FF]">
            <Sparkles aria-hidden="true" className="h-4 w-4" />
          </span>
          <div>
            <p className="text-sm font-semibold tracking-tight text-slate-950 sm:text-base">
              Fainanshal — Your Business Growth Partner
            </p>
            <p className="mt-1 text-sm leading-6 text-slate-600">
              Registration, compliance, accounting and funding support in one platform.
            </p>
          </div>
        </div>
        <Link
          href="/services"
          className="inline-flex w-fit shrink-0 items-center gap-2 rounded-lg bg-[#2952FF] px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/15 transition hover:-translate-y-0.5 hover:bg-indigo-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2952FF]"
        >
          Explore Services
          <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </Link>
      </div>
      <button
        type="button"
        onClick={() => setVisible(false)}
        aria-label="Dismiss announcement"
        className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-full text-slate-500 transition hover:bg-white hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2952FF] sm:right-6 lg:right-8"
      >
        <X aria-hidden="true" className="h-4 w-4" />
      </button>
    </aside>
  );
}
