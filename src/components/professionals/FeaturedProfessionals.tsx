import Link from "next/link";
import { ArrowRight, BadgeCheck, BriefcaseBusiness, Star, TrendingUp } from "lucide-react";

const featuredProfessionals = [
  {
    name: "Ananya Rao",
    qualification: "CA, CFA",
    profession: "Virtual CFO and Startup Funding Advisor",
    countries: "India, UAE, Singapore",
    rating: "4.9",
    experience: "12 years",
    clients: "310+",
    successRate: "96%",
    tags: ["Virtual CFO", "Funding", "SaaS Finance"],
    availability: "Available this week",
  },
  {
    name: "Kabir Mehta",
    qualification: "ACCA",
    profession: "International Accounting and UAE VAT Expert",
    countries: "UAE, UK, India",
    rating: "4.8",
    experience: "9 years",
    clients: "220+",
    successRate: "94%",
    tags: ["UAE VAT", "UK Accounting", "Bookkeeping"],
    availability: "2 slots open",
  },
  {
    name: "Nisha Menon",
    qualification: "CS, CMA",
    profession: "Compliance, Secretarial, and Governance Specialist",
    countries: "India, UK",
    rating: "5.0",
    experience: "11 years",
    clients: "185+",
    successRate: "98%",
    tags: ["Compliance", "MCA", "Board Support"],
    availability: "Available now",
  },
] as const;

export default function FeaturedProfessionals() {
  return (
    <section className="bg-white px-5 py-16 sm:px-6 lg:px-8" id="professionals">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#002BFF]">
              Featured Professionals
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              Handpicked experts with proven outcomes
            </h2>
          </div>
          <Link href="/contact" className="inline-flex items-center gap-2 text-sm font-semibold text-[#002BFF]">
            Get matched by Fainanshal
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-9 grid gap-5 lg:grid-cols-3">
          {featuredProfessionals.map((professional) => (
            <article
              key={professional.name}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/60 transition hover:-translate-y-1 hover:shadow-2xl hover:shadow-blue-100"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-950 text-base font-semibold text-white">
                    {professional.name
                      .split(" ")
                      .map((name) => name[0])
                      .join("")}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg font-semibold text-slate-950">{professional.name}</h3>
                      <BadgeCheck className="h-5 w-5 text-[#002BFF]" />
                    </div>
                    <p className="mt-1 text-sm font-semibold text-[#002BFF]">{professional.qualification}</p>
                  </div>
                </div>
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                  {professional.availability}
                </span>
              </div>

              <p className="mt-5 min-h-12 text-sm leading-6 text-slate-600">{professional.profession}</p>
              <p className="mt-3 text-sm font-medium text-slate-500">{professional.countries}</p>

              <div className="mt-5 grid grid-cols-2 gap-3">
                {[
                  { label: "Rating", value: professional.rating, icon: Star },
                  { label: "Experience", value: professional.experience, icon: BriefcaseBusiness },
                  { label: "Clients", value: professional.clients, icon: BadgeCheck },
                  { label: "Success rate", value: professional.successRate, icon: TrendingUp },
                ].map((stat) => {
                  const Icon = stat.icon;

                  return (
                    <div key={stat.label} className="rounded-xl bg-slate-50 p-3">
                      <Icon className="h-4 w-4 text-[#002BFF]" />
                      <p className="mt-2 text-lg font-semibold text-slate-950">{stat.value}</p>
                      <p className="text-xs font-medium text-slate-500">{stat.label}</p>
                    </div>
                  );
                })}
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {professional.tags.map((tag) => (
                  <span key={tag} className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-[#002BFF]">
                    {tag}
                  </span>
                ))}
              </div>

              <Link
                href="/contact"
                className="mt-6 inline-flex w-full items-center justify-center rounded-xl bg-[#002BFF] px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                View Profile
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
