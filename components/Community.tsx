"use client";

import { MessageCircle, Rocket, UsersRound } from "lucide-react";
import { MotionSection } from "@/components/motion";

export default function Community() {
  return (
    <MotionSection
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      className="mx-auto max-w-7xl px-5 py-24 sm:px-6 lg:px-8"
    >
      <div className="grid gap-10 rounded-[2rem] border border-slate-200 bg-gradient-to-br from-white to-blue-50/70 p-6 shadow-2xl shadow-blue-950/10 sm:p-10 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#2952FF]">Community</p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950">
            Founder intelligence, vetted operators, and practical playbooks.
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-600">
            Build alongside founders, accountants, legal professionals, and
            finance operators who understand startup velocity.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { title: "Founder Circles", text: "Private cohorts for launch and scale milestones.", icon: Rocket },
            { title: "Expert AMAs", text: "Live sessions with operators, CFOs, and legal partners.", icon: MessageCircle },
            { title: "Marketplace", text: "A curated network for tax, legal, payroll, and accounting.", icon: UsersRound },
          ].map((item) => (
            <div key={item.title} className="rounded-3xl border border-white/80 bg-white p-5 shadow-xl shadow-blue-950/[0.05]">
              <item.icon className="h-6 w-6 text-[#2952FF]" />
              <h3 className="mt-8 text-lg font-semibold text-slate-950">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
