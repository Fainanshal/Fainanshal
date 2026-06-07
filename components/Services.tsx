"use client";

import type { LucideIcon } from "lucide-react";
import {
  BadgeCheck,
  Bot,
  BriefcaseBusiness,
  Calculator,
  FileCheck2,
  Globe2,
  Handshake,
  Landmark,
  LibraryBig,
  ReceiptText,
  Scale,
  Users,
} from "lucide-react";
import { MotionArticle, MotionSection } from "@/components/motion";

const services: { title: string; description: string; icon: LucideIcon }[] = [
  { title: "Company Registration", description: "Entity setup, founder docs, and launch workflows.", icon: Landmark },
  { title: "GST & Tax", description: "Tax calendars, filings, reconciliations, and advisory.", icon: ReceiptText },
  { title: "Compliance", description: "Board-ready controls, deadlines, and statutory checklists.", icon: FileCheck2 },
  { title: "Accounting", description: "Live books, reporting packs, and financial close support.", icon: Calculator },
  { title: "Bookkeeping", description: "Clean ledgers, receipt capture, and monthly categorization.", icon: LibraryBig },
  { title: "Payroll", description: "Payroll operations, approvals, and compliance coordination.", icon: Users },
  { title: "Legal Services", description: "Contracts, policies, founder agreements, and reviews.", icon: Scale },
  { title: "Trademark", description: "Brand protection workflows from search to response.", icon: BadgeCheck },
  { title: "AI Assistant", description: "Instant answers across filings, deadlines, and financial KPIs.", icon: Bot },
  { title: "Startup Community", description: "Founder circles, events, and operator playbooks.", icon: Handshake },
  { title: "Professional Marketplace", description: "Connect with vetted finance, legal, and tax experts.", icon: BriefcaseBusiness },
  { title: "Global Expansion", description: "US-style launch infrastructure for borderless companies.", icon: Globe2 },
];

export default function Services() {
  return (
    <MotionSection
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      id="services"
      className="mx-auto max-w-7xl px-5 py-24 sm:px-6 lg:px-8"
    >
      <div className="mb-12 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#2952FF]">Services</p>
          <h2 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
            The finance, compliance, and operations stack founders wish existed.
          </h2>
        </div>
        <p className="max-w-xl text-lg leading-8 text-slate-600">
          Modern SaaS workflows for formation, tax, accounting, payroll, legal,
          professional services, and global expansion.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {services.map((service, index) => (
          <MotionArticle
            key={service.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ delay: index * 0.035 }}
            whileHover={{ y: -8, scale: 1.01 }}
            className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-950/[0.04] transition"
          >
            <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-50 to-purple-100 text-[#2952FF]">
              <service.icon className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-semibold text-slate-950">{service.title}</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600">{service.description}</p>
          </MotionArticle>
        ))}
      </div>
    </MotionSection>
  );
}
