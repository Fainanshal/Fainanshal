import { ClipboardList, MessageSquareText, Search, Send } from "lucide-react";

const steps = [
  { title: "Search", description: "Filter by expertise, location, industry, and service model.", icon: Search },
  { title: "Connect", description: "Shortlist verified professionals and discuss your business need.", icon: MessageSquareText },
  { title: "Assign", description: "Confirm scope, milestones, documents, and delivery timelines.", icon: Send },
  { title: "Track", description: "Monitor status, deliverables, and compliance progress in one place.", icon: ClipboardList },
] as const;

export default function ProfessionalHowItWorks() {
  return (
    <section className="bg-slate-50 px-5 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#002BFF]">
            How It Works
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">
            From search to completion without friction
          </h2>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-4">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <article key={step.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#002BFF] text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="text-sm font-semibold text-slate-300">0{index + 1}</span>
                </div>
                <h3 className="mt-5 text-xl font-semibold text-slate-950">{step.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{step.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
