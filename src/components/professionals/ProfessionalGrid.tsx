import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";

const professionals = [
  {
    name: "Rohan Iyer",
    qualification: "CA",
    specialization: "GST, audit, and business tax planning",
    countryExpertise: "India",
    rating: "4.8",
    tags: ["GST", "Audit", "Tax"],
  },
  {
    name: "Sara Thomas",
    qualification: "ACCA",
    specialization: "UK accounting and monthly bookkeeping",
    countryExpertise: "United Kingdom",
    rating: "4.9",
    tags: ["UK Books", "Payroll", "VAT"],
  },
  {
    name: "Adeel Khan",
    qualification: "CMA",
    specialization: "Cost controls and financial planning",
    countryExpertise: "UAE, India",
    rating: "4.7",
    tags: ["FP&A", "Costing", "Dashboards"],
  },
  {
    name: "Meera Shah",
    qualification: "CS",
    specialization: "Company law, MCA, and board compliance",
    countryExpertise: "India",
    rating: "5.0",
    tags: ["MCA", "ROC", "Governance"],
  },
  {
    name: "Dev Arora",
    qualification: "CPA",
    specialization: "Cross-border accounting for funded startups",
    countryExpertise: "US, India",
    rating: "4.8",
    tags: ["Startup", "US GAAP", "Reporting"],
  },
  {
    name: "Priya Nair",
    qualification: "CA, DISA",
    specialization: "Compliance assurance and internal controls",
    countryExpertise: "India, Singapore",
    rating: "4.9",
    tags: ["Controls", "Risk", "Compliance"],
  },
] as const;

export default function ProfessionalGrid() {
  return (
    <div>
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#002BFF]">
          All Professionals
        </p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">
          Browse verified specialists by need
        </h2>
      </div>

      <div className="mt-9 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {professionals.map((professional) => (
          <article key={professional.name} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-lg font-semibold text-slate-950">{professional.name}</h3>
                <p className="mt-1 text-sm font-semibold text-[#002BFF]">{professional.qualification}</p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1 text-sm font-semibold text-amber-700">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                {professional.rating}
              </span>
            </div>

            <p className="mt-4 text-sm leading-6 text-slate-600">{professional.specialization}</p>
            <p className="mt-3 text-sm font-medium text-slate-500">
              Country expertise: {professional.countryExpertise}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {professional.tags.map((tag) => (
                <span key={tag} className="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-600">
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-800 transition hover:border-blue-200 hover:text-[#002BFF]"
              >
                View Profile
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#002BFF] px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                Connect
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
