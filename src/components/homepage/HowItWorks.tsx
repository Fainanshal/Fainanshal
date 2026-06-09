import {
  BadgeCheck,
  BriefcaseBusiness,
  ClipboardList,
  Rocket,
  ShieldCheck,
  TrendingUp,
  UserPlus,
  UsersRound,
} from "lucide-react";

const steps = [
  {
    title: "Founder",
    text: "A founder enters Fainanshal with an idea, business goal, or early-stage need.",
    icon: Rocket,
  },
  {
    title: "Creates Account",
    text: "They create an account and choose the path that matches their business stage.",
    icon: UserPlus,
  },
  {
    title: "Submits Business Idea",
    text: "The founder shares business details, goals, location, and required support.",
    icon: ClipboardList,
  },
  {
    title: "Professional Assigned",
    text: "Fainanshal connects the founder with a verified professional or advisor.",
    icon: UsersRound,
  },
  {
    title: "Business Launched",
    text: "Registration, setup, documents, and early operating requirements are handled.",
    icon: BriefcaseBusiness,
  },
  {
    title: "Compliance Managed",
    text: "Ongoing tax, accounting, filing, and compliance tasks are tracked in one place.",
    icon: ShieldCheck,
  },
  {
    title: "Funding Support",
    text: "The business gets help preparing documents, financials, and investor readiness.",
    icon: BadgeCheck,
  },
  {
    title: "Business Grows",
    text: "Fainanshal supports advisory, operations, and growth as the company scales.",
    icon: TrendingUp,
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative overflow-hidden bg-slate-50 px-5 py-24 sm:px-6 lg:px-8">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-200 to-transparent" />
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#2952FF]">How it works</p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
            How Fainanshal Works
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-600">
            From the first idea to ongoing growth, every step is guided through the platform.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <article
              key={step.title}
              className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-950/[0.04] transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-blue-950/10"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-[#2952FF]">0{index + 1}</span>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-[#2952FF] transition group-hover:bg-[#2952FF] group-hover:text-white">
                  <step.icon className="h-5 w-5" />
                </div>
              </div>
              <h3 className="mt-8 text-xl font-semibold tracking-tight text-slate-950">{step.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{step.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
