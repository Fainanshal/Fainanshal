import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  BriefcaseBusiness,
  CheckCircle2,
  Clock3,
  Globe2,
  ShieldCheck,
  Star,
} from "lucide-react";

const profileStats = [
  { label: "Rating", value: "4.9", icon: Star },
  { label: "Clients", value: "312", icon: BriefcaseBusiness },
  { label: "Success", value: "96%", icon: BarChart3 },
] as const;

const workItems = [
  "Company setup roadmap approved",
  "GST and compliance documents verified",
  "Funding readiness review scheduled",
] as const;

export default function ProfessionalHero() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="absolute inset-x-0 top-0 h-64 bg-[radial-gradient(circle_at_top_right,rgba(0,43,255,0.14),transparent_36rem)]" />
      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-[minmax(0,1fr)] items-center gap-12 px-5 pb-16 pt-14 sm:px-6 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] lg:px-8 lg:pb-24 lg:pt-20">
        <div className="min-w-0 max-w-full">
          <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-semibold leading-6 text-[#002BFF] shadow-sm">
            <ShieldCheck className="h-4 w-4" />
            <span className="min-w-0">Verified finance, compliance, and growth experts</span>
          </div>
          <h1 className="mt-7 max-w-full text-4xl font-semibold leading-tight tracking-tight text-slate-950 [overflow-wrap:anywhere] sm:max-w-4xl sm:text-5xl lg:text-6xl">
            Find the Right Professional for Your Business
          </h1>
          <p className="mt-6 max-w-full text-lg leading-8 text-slate-600 sm:max-w-2xl">
            Connect with verified CA, ACCA, CS, CMA, accountants, tax advisors,
            compliance experts, and startup funding advisors who understand your
            business and deliver results.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="#professionals"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#002BFF] px-6 py-3.5 text-sm font-semibold text-white shadow-xl shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700 sm:w-auto"
            >
              Browse Professionals
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/professionals/join"
              className="inline-flex w-full items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-900 shadow-sm transition hover:border-blue-200 hover:text-[#002BFF] sm:w-auto"
            >
              Join as Professional
            </Link>
          </div>
        </div>

        <div className="min-w-0 max-w-full rounded-[2rem] border border-slate-200 bg-white p-4 shadow-2xl shadow-slate-200/70">
          <div className="min-w-0 max-w-full overflow-hidden rounded-[1.5rem] border border-slate-100 bg-slate-50 p-5">
            <div className="flex flex-col gap-4 rounded-2xl bg-white p-5 shadow-sm sm:flex-row sm:items-start sm:justify-between">
              <div className="flex min-w-0 items-center gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#002BFF] text-xl font-semibold text-white">
                  AR
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h2 className="text-lg font-semibold text-slate-950">
                      Ananya Rao
                    </h2>
                    <BadgeCheck className="h-5 w-5 fill-blue-50 text-[#002BFF]" />
                  </div>
                  <p className="mt-1 text-sm leading-6 text-slate-500">
                    CA, Virtual CFO and Funding Advisor
                  </p>
                </div>
              </div>
              <span className="w-fit rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                Available now
              </span>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {profileStats.map((stat) => {
                const Icon = stat.icon;

                return (
                  <div key={stat.label} className="rounded-2xl bg-white p-4 shadow-sm">
                    <Icon className="h-5 w-5 text-[#002BFF]" />
                    <p className="mt-3 text-2xl font-semibold text-slate-950">
                      {stat.value}
                    </p>
                    <p className="text-xs font-medium text-slate-500">{stat.label}</p>
                  </div>
                );
              })}
            </div>

            <div className="mt-4 rounded-2xl bg-white p-5 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-semibold text-slate-950">
                  Active engagement
                </p>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500">
                  <Clock3 className="h-3.5 w-3.5" />
                  3 days left
                </span>
              </div>
              <div className="mt-4 grid gap-3">
                {workItems.map((item) => (
                  <div key={item} className="flex items-center gap-3 text-sm text-slate-600">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {["India", "UAE", "UK", "SaaS", "Tax advisory"].map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600"
                >
                  <Globe2 className="h-3.5 w-3.5 text-[#002BFF]" />
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
