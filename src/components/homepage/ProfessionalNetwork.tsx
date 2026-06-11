import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  BriefcaseBusiness,
  Globe2,
  MessageSquare,
  UsersRound,
} from "lucide-react";

const features = [
  {
    title: "Verified experts",
    description:
      "CA, ACCA, CS, CMA, accounting, tax, compliance, and funding professionals reviewed for business support.",
    icon: BadgeCheck,
  },
  {
    title: "Service matching",
    description:
      "Search by expertise, country, industry, experience, availability, language, and service type.",
    icon: BriefcaseBusiness,
  },
  {
    title: "Multi-country support",
    description:
      "Find specialists for India, UAE, UK, Singapore, US, and cross-border operating needs.",
    icon: Globe2,
  },
  {
    title: "Client collaboration",
    description:
      "Connect, assign work, and track documents, milestones, compliance tasks, and advisory progress.",
    icon: MessageSquare,
  },
];

export default function ProfessionalNetwork() {
  return (
    <section id="professional-network" className="mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:px-8">
      <div className="mb-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#2952FF]">Professional network</p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950">
            Verified professionals for setup, compliance, funding, and growth.
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-600">
            Browse trusted finance and compliance experts who understand business
            execution, documents, deadlines, and founder-stage urgency.
          </p>
        </div>
        <Link
          href="/professionals"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#2952FF] px-5 py-3 text-sm font-semibold text-white shadow-xl shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-indigo-600"
        >
          Browse Professionals
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
      <div className="grid gap-4 md:grid-cols-4">
        {features.map((feature) => (
          <article key={feature.title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <feature.icon className="h-6 w-6 text-[#2952FF]" />
            <h3 className="mt-8 text-lg font-semibold text-slate-950">{feature.title}</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600">{feature.description}</p>
          </article>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        {["CA Services", "ACCA Services", "GST & Tax", "Virtual CFO", "Startup Funding"].map((item) => (
          <Link
            key={item}
            href="/professionals"
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-blue-200 hover:text-[#2952FF]"
          >
            <UsersRound className="h-4 w-4 text-[#2952FF]" />
            {item}
          </Link>
        ))}
      </div>
    </section>
  );
}
