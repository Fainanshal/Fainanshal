import Link from "next/link";
import { Banknote, ClipboardCheck, FileText, Presentation } from "lucide-react";

const items = [
  {
    title: "Readiness check",
    description: "Review your numbers, compliance status, documents, and operational readiness.",
    icon: ClipboardCheck,
  },
  {
    title: "Pitch support",
    description: "Shape your pitch, narrative, assumptions, and responses for investor discussions.",
    icon: Presentation,
  },
  {
    title: "Financial documents",
    description: "Prepare statements, projections, cap table inputs, diligence files, and data rooms.",
    icon: FileText,
  },
  {
    title: "Funding connections",
    description: "Work with advisors who understand startup funding workflows and investor expectations.",
    icon: Banknote,
  },
];

export default function StartupFunding() {
  return (
    <section id="startup-funding" className="bg-slate-950 px-5 py-20 text-white sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-blue-300">Startup funding</p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight">Prepare your business for funding conversations.</h2>
          <p className="mt-5 text-lg leading-8 text-slate-300">
            Build investor confidence with clean documents, practical financials,
            structured diligence files, and advisors who understand funding
            conversations.
          </p>
          <Link href="/contact" className="mt-8 inline-flex rounded-lg bg-white px-5 py-3 text-sm font-semibold text-slate-950">
            Explore funding support
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {items.map((item) => (
            <article key={item.title} className="border border-white/10 bg-white/[0.04] p-5">
              <item.icon className="h-6 w-6 text-blue-300" />
              <h3 className="mt-8 text-lg font-semibold">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-300">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
