"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarCheck, Play, ShieldCheck } from "lucide-react";
import { MotionDiv, MotionSection } from "@/components/motion";
import DashboardPreview from "@/components/DashboardPreview";
import AIAssistant from "@/components/AIAssistant";

export default function Hero() {
  return (
    <MotionSection
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="relative isolate overflow-hidden bg-white"
    >
      <div className="absolute inset-0 -z-10 premium-grid opacity-70" />
      <div className="absolute left-1/2 top-0 -z-10 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-indigo-200/50 blur-3xl" />
      <div className="absolute right-0 top-28 -z-10 h-80 w-80 rounded-full bg-purple-200/55 blur-3xl" />

      <div className="mx-auto grid min-h-[calc(100vh-80px)] max-w-7xl items-center gap-12 px-5 py-16 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
        <div>
          <MotionDiv
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="mb-7 inline-flex items-center gap-3 rounded-full border border-blue-100 bg-white/80 px-3.5 py-2 text-sm font-semibold text-slate-700 shadow-xl shadow-blue-900/5 backdrop-blur"
          >
            <Image
              src="/fainanshal-logo.png"
              alt="Fainanshal logo"
              width={26}
              height={26}
              className="h-6 w-6 rounded-lg object-cover"
            />
            AI operating system for founder finance
          </MotionDiv>

          <MotionDiv
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
          >
            <h1 className="max-w-4xl text-5xl font-semibold leading-[0.98] tracking-tight text-slate-950 sm:text-6xl lg:text-7xl">
              Start & Scale Your Business Without{" "}
              <span className="text-gradient">Compliance Stress.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-600 sm:text-xl">
              Fainanshal handles compliance, accounting, operations, and growth
              infrastructure so founders can focus on building great companies.
            </p>
          </MotionDiv>

          <MotionDiv
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#2952FF] px-6 py-4 text-sm font-semibold text-white shadow-2xl shadow-blue-600/25 transition hover:-translate-y-1 hover:bg-indigo-600"
            >
              Start Your Startup
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-4 text-sm font-semibold text-slate-900 shadow-xl shadow-slate-900/5 transition hover:-translate-y-1 hover:border-blue-200"
            >
              <CalendarCheck className="h-4 w-4 text-[#2952FF]" />
              Book Consultation
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-2 rounded-full px-6 py-4 text-sm font-semibold text-slate-700 transition hover:text-[#2952FF]"
            >
              <Play className="h-4 w-4" />
              Explore Platform
            </Link>
          </MotionDiv>

          <div className="mt-10 grid max-w-xl grid-cols-3 gap-3">
            {["SOC-ready workflows", "AI deadline review", "Global launch stack"].map(
              (item) => (
                <div key={item} className="rounded-2xl border border-slate-200 bg-white/75 p-3 text-xs font-semibold text-slate-600 shadow-sm">
                  <ShieldCheck className="mb-2 h-4 w-4 text-[#2952FF]" />
                  {item}
                </div>
              ),
            )}
          </div>
        </div>

        <div className="relative">
          <MotionDiv
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -left-4 top-8 z-10 hidden rounded-3xl border border-white/70 bg-white/80 p-4 shadow-2xl shadow-indigo-900/10 backdrop-blur-xl sm:block"
          >
            <p className="text-xs font-semibold uppercase text-slate-400">Compliance Score</p>
            <p className="mt-1 text-3xl font-semibold text-slate-950">97%</p>
          </MotionDiv>
          <MotionDiv
            animate={{ y: [0, 16, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -right-2 bottom-24 z-10 hidden rounded-3xl border border-white/70 bg-white/85 p-4 shadow-2xl shadow-blue-900/10 backdrop-blur-xl sm:block"
          >
            <p className="text-xs font-semibold uppercase text-slate-400">Cash Flow</p>
            <p className="mt-1 text-3xl font-semibold text-emerald-600">+$84k</p>
          </MotionDiv>
          <DashboardPreview />
          <AIAssistant compact />
        </div>
      </div>
    </MotionSection>
  );
}
