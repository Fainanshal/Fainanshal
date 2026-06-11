import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  BriefcaseBusiness,
  CalendarClock,
  Check,
  FolderOpen,
  Gauge,
  Landmark,
  ListChecks,
  MessageSquareText,
  ShieldCheck,
  UserRoundCheck,
} from "lucide-react";

const dashboardModules = [
  {
    title: "Business Profile",
    detail: "Launch stage setup",
    status: "82%",
    icon: BriefcaseBusiness,
  },
  {
    title: "Assigned Professional",
    detail: "Verified CA matched",
    status: "Active",
    icon: UserRoundCheck,
  },
  {
    title: "Compliance Tracker",
    detail: "3 tasks due this month",
    status: "On track",
    icon: ShieldCheck,
  },
  {
    title: "Funding Readiness",
    detail: "Deck and financials review",
    status: "68%",
    icon: Gauge,
  },
  {
    title: "Document Center",
    detail: "12 files organized",
    status: "Ready",
    icon: FolderOpen,
  },
  {
    title: "Business Registration",
    detail: "Entity setup in review",
    status: "Step 3",
    icon: Landmark,
  },
  {
    title: "Investor Readiness",
    detail: "Data room checklist",
    status: "74%",
    icon: BadgeCheck,
  },
  {
    title: "Current Tasks",
    detail: "5 open actions",
    status: "Today",
    icon: ListChecks,
  },
  {
    title: "Messages",
    detail: "2 professional updates",
    status: "New",
    icon: MessageSquareText,
  },
  {
    title: "Upcoming Compliance",
    detail: "GST filing due soon",
    status: "7 days",
    icon: CalendarClock,
  },
];

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-white px-5 py-20 sm:px-6 lg:px-8">
      <div className="absolute inset-0 -z-10 premium-grid opacity-60" />
      <div className="absolute left-1/2 top-0 -z-10 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-blue-100 blur-3xl" />
      <div className="absolute right-0 top-32 -z-10 h-[26rem] w-[26rem] rounded-full bg-emerald-100/70 blur-3xl" />

      <div className="mx-auto grid min-h-[calc(100vh-80px)] max-w-7xl gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/85 px-3.5 py-2 text-sm font-semibold text-slate-700 shadow-xl shadow-blue-950/5 backdrop-blur">
            <BadgeCheck className="h-4 w-4 text-[#2952FF]" />
            Business support for every stage
          </div>

          <h1 className="mt-7 max-w-4xl text-5xl font-semibold leading-[1.02] tracking-tight text-slate-950 sm:text-6xl lg:text-7xl">
            Start, Manage, Fund & Grow Your Business
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            Turn your business idea into a real business.
          </p>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">
            Fainanshal connects founders and businesses with verified
            professionals who help with registration, compliance, accounting,
            funding, and ongoing growth support - all managed from one platform.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link
              href="/professionals"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#2952FF] px-5 py-3.5 text-sm font-semibold text-white shadow-2xl shadow-blue-600/25 transition hover:-translate-y-0.5 hover:bg-indigo-600"
            >
              Start Your Business Journey
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white px-5 py-3.5 text-sm font-semibold text-slate-900 shadow-xl shadow-slate-950/5 transition hover:-translate-y-0.5 hover:border-blue-200"
            >
              I Already Have a Business
            </Link>
            <Link
              href="/professionals/join"
              className="inline-flex items-center justify-center rounded-lg px-5 py-3.5 text-sm font-semibold text-slate-700 transition hover:text-[#2952FF]"
            >
              Join as Professional
            </Link>
          </div>

          <div className="mt-8 flex max-w-3xl flex-wrap gap-2.5">
            {[
              "Business Registration",
              "Compliance Management",
              "Startup Funding",
              "Professional Network",
              "Business Advisory",
            ].map((item) => (
              <div
                key={item}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-3.5 py-2 text-sm font-semibold text-slate-700 shadow-sm"
              >
                <Check className="h-4 w-4 text-emerald-500" />
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="absolute -left-4 top-8 hidden rounded-lg border border-white/70 bg-white/85 p-4 shadow-2xl shadow-blue-950/10 backdrop-blur-xl sm:block">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">Readiness</p>
            <p className="mt-1 text-3xl font-semibold text-slate-950">92%</p>
          </div>

          <div className="absolute -right-2 bottom-10 hidden rounded-lg border border-white/70 bg-white/85 p-4 shadow-2xl shadow-emerald-950/10 backdrop-blur-xl sm:block">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">Expert Match</p>
            <p className="mt-1 text-3xl font-semibold text-emerald-600">Live</p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 shadow-2xl shadow-blue-950/20">
            <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.04] px-5 py-4">
              <div>
                <p className="text-sm font-semibold text-white">Fainanshal Dashboard</p>
                <p className="mt-1 text-xs text-slate-400">Business operations workspace</p>
              </div>
              <div className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-300">
                On track
              </div>
            </div>

            <div className="grid gap-4 p-4 sm:grid-cols-[0.78fr_1.22fr]">
              <aside className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Company</p>
                <h3 className="mt-3 text-xl font-semibold text-white">Nova Retail Labs</h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">
                  Private limited setup with advisory, compliance, and funding workflows.
                </p>
                <div className="mt-5 space-y-3">
                  {["Profile verified", "Documents synced", "Advisor assigned"].map((item) => (
                    <div key={item} className="flex items-center gap-2 text-sm font-medium text-slate-300">
                      <BadgeCheck className="h-4 w-4 text-emerald-300" />
                      {item}
                    </div>
                  ))}
                </div>
              </aside>

              <div className="grid max-h-[29rem] gap-2 overflow-hidden">
                {dashboardModules.map((module) => (
                  <article
                    key={module.title}
                    className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.06] p-3"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-400/10 text-blue-300">
                      <module.icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="truncate text-sm font-semibold text-white">{module.title}</h3>
                      <p className="mt-1 truncate text-xs text-slate-400">{module.detail}</p>
                    </div>
                    <span className="rounded-full bg-white/10 px-2.5 py-1 text-xs font-semibold text-slate-200">
                      {module.status}
                    </span>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
