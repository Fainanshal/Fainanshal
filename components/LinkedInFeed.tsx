"use client";

import { BriefcaseBusiness, RefreshCcw } from "lucide-react";
import { MotionSection } from "@/components/motion";

const fallbackPosts = [
  {
    title: "Founder compliance calendar",
    body: "A practical breakdown of what early-stage teams should close before monthly investor reporting.",
    date: "Jun 2026",
  },
  {
    title: "AI finance ops",
    body: "How connected books, payroll, and legal workflows reduce founder context switching.",
    date: "Jun 2026",
  },
  {
    title: "Global expansion readiness",
    body: "Signals that a startup is ready to graduate from local setup to cross-border operating controls.",
    date: "May 2026",
  },
];

export default function LinkedInFeed() {
  return (
    <MotionSection
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      className="mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:px-8"
    >
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#2952FF]">LinkedIn Feed</p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950">
            Built for automatic LinkedIn updates.
          </h2>
        </div>
        <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-semibold text-[#2952FF]">
          <RefreshCcw className="h-4 w-4" />
          API-ready placeholder
        </div>
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        {fallbackPosts.map((post) => (
          <article key={post.title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-950/[0.04]">
            <div className="mb-8 flex items-center justify-between">
              <BriefcaseBusiness className="h-6 w-6 text-[#0A66C2]" />
              <span className="text-sm font-medium text-slate-400">{post.date}</span>
            </div>
            <h3 className="text-xl font-semibold text-slate-950">{post.title}</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600">{post.body}</p>
          </article>
        ))}
      </div>
      <p className="mt-5 text-sm leading-6 text-slate-500">
        Integration path: replace `fallbackPosts` with a server-side LinkedIn API fetch,
        cache posts, and render the same card contract.
      </p>
    </MotionSection>
  );
}
