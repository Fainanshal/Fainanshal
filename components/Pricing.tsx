"use client";

import Link from "next/link";
import { Check, Sparkles } from "lucide-react";
import { MotionArticle, MotionSection } from "@/components/motion";

const plans = [
  {
    name: "Launch",
    price: "$149",
    description: "For founders setting up operations and first compliance workflows.",
    features: ["Company setup workflows", "GST and tax calendar", "AI compliance assistant", "Monthly bookkeeping"],
  },
  {
    name: "Scale",
    price: "$399",
    description: "For growing startups that need finance ops, payroll, and reporting.",
    features: ["Everything in Launch", "Payroll operations", "Founder dashboard", "Professional marketplace"],
    featured: true,
  },
  {
    name: "Global",
    price: "Custom",
    description: "For teams expanding across markets with investor-grade controls.",
    features: ["Multi-entity readiness", "Admin dashboard", "Legal and trademark desk", "Dedicated advisory team"],
  },
];

export default function Pricing() {
  return (
    <MotionSection
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      className="mx-auto max-w-7xl px-5 py-24 sm:px-6 lg:px-8"
    >
      <div className="mx-auto mb-12 max-w-3xl text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#2952FF]">Pricing</p>
        <h2 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
          Premium finance infrastructure priced for momentum.
        </h2>
      </div>
      <div className="grid gap-5 lg:grid-cols-3">
        {plans.map((plan) => (
          <MotionArticle
            key={plan.name}
            whileHover={{ y: -8 }}
            className={`rounded-[2rem] border p-6 shadow-2xl ${
              plan.featured
                ? "border-[#2952FF] bg-slate-950 text-white shadow-blue-950/20"
                : "border-slate-200 bg-white text-slate-950 shadow-slate-950/[0.05]"
            }`}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-semibold">{plan.name}</h3>
              {plan.featured ? <Sparkles className="h-5 w-5 text-blue-300" /> : null}
            </div>
            <p className={`mt-4 text-sm leading-6 ${plan.featured ? "text-slate-300" : "text-slate-600"}`}>
              {plan.description}
            </p>
            <p className="mt-8 text-5xl font-semibold tracking-tight">
              {plan.price}
              {plan.price.startsWith("$") ? <span className="text-base font-medium text-slate-400">/mo</span> : null}
            </p>
            <Link
              href="/contact"
              className={`mt-8 inline-flex w-full justify-center rounded-full px-5 py-3 text-sm font-semibold ${
                plan.featured ? "bg-white text-slate-950" : "bg-[#2952FF] text-white"
              }`}
            >
              Get Started
            </Link>
            <div className="mt-8 space-y-3">
              {plan.features.map((feature) => (
                <div key={feature} className="flex items-center gap-3 text-sm">
                  <Check className={`h-4 w-4 ${plan.featured ? "text-blue-300" : "text-[#2952FF]"}`} />
                  {feature}
                </div>
              ))}
            </div>
          </MotionArticle>
        ))}
      </div>
    </MotionSection>
  );
}
