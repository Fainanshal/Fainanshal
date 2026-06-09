import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Rocket,
  Users,
} from "lucide-react";

const users = [
  {
    title: "Founder / Business Idea",
    text: "Have a business idea but don't know where to start?",
    benefits: [
      "Business idea discussion",
      "Company registration support",
      "Accounting setup",
      "Compliance roadmap",
      "Startup funding preparation",
    ],
    button: "Start My Business",
    href: "/contact",
    icon: Rocket,
  },
  {
    title: "Existing Business",
    text: "Already running a business and need support?",
    benefits: [
      "Accounting & bookkeeping",
      "Tax & compliance",
      "Payroll support",
      "Virtual CFO",
      "Growth advisory",
    ],
    button: "Manage My Business",
    href: "/contact",
    icon: Building2,
  },
  {
    title: "Professional",
    text: "Join our network of experts and advisors.",
    benefits: [
      "Work with startups",
      "Get client assignments",
      "Manage projects",
      "Earn through platform",
      "Build professional profile",
    ],
    button: "Join Network",
    href: "/contact",
    icon: Users,
  },
];

export default function WhoWeHelp() {
  return (
    <section id="who-we-help" className="relative isolate overflow-hidden bg-white px-5 py-24 sm:px-6 lg:px-8">
      <div className="absolute inset-x-0 top-0 -z-10 h-[32rem] bg-gradient-to-b from-blue-50 via-white to-white" />
      <div className="absolute left-1/2 top-20 -z-10 h-80 w-80 -translate-x-1/2 rounded-full bg-cyan-100/70 blur-3xl" />
      <div className="mx-auto max-w-7xl">
      <div className="mx-auto mb-10 max-w-3xl text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#2952FF]">Who are you?</p>
        <h2 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
          Choose Your Business Journey
        </h2>
        <p className="mt-5 text-lg leading-8 text-slate-600">
          Fainanshal supports founders, businesses, and professionals through every stage of growth.
        </p>
      </div>
      <div className="grid gap-5 lg:grid-cols-3">
        {users.map((user) => (
          <article
            key={user.title}
            className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white/95 p-7 shadow-2xl shadow-slate-950/[0.06] transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:bg-white hover:shadow-blue-950/15"
          >
            <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#2952FF] via-cyan-400 to-emerald-400 opacity-70 transition group-hover:opacity-100" />
            <div className="absolute right-0 top-0 h-32 w-32 translate-x-10 -translate-y-10 rounded-full bg-gradient-to-br from-blue-100 to-emerald-100 opacity-70 blur-2xl transition group-hover:opacity-100" />
            <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-50 to-cyan-50 text-[#2952FF] ring-1 ring-blue-100 transition group-hover:scale-105 group-hover:bg-[#2952FF] group-hover:text-white">
              <user.icon className="h-8 w-8" />
            </div>
            <h3 className="relative mt-8 text-2xl font-semibold tracking-tight text-slate-950">{user.title}</h3>
            <p className="relative mt-4 text-base leading-7 text-slate-600">{user.text}</p>
            <div className="relative mt-7 space-y-3">
              {user.benefits.map((benefit) => (
                <div key={benefit} className="flex items-center gap-3 text-sm font-semibold text-slate-700">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                  {benefit}
                </div>
              ))}
            </div>
            <Link
              href={user.href}
              className="relative mt-9 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-950 px-5 py-3.5 text-sm font-semibold text-white shadow-xl shadow-slate-950/10 transition group-hover:bg-[#2952FF] group-hover:shadow-blue-600/20"
            >
              {user.button}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </article>
        ))}
      </div>
      </div>
    </section>
  );
}
