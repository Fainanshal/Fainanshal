import { Filter, RotateCcw, Search, SlidersHorizontal } from "lucide-react";

const filters = [
  { label: "Expertise", options: ["All expertise", "CA Services", "Tax Advisory", "Virtual CFO"] },
  { label: "Country", options: ["All countries", "India", "UAE", "United Kingdom", "Singapore"] },
  { label: "Industry", options: ["All industries", "SaaS", "Manufacturing", "E-commerce", "Healthcare"] },
  { label: "Experience", options: ["Any experience", "3+ years", "5+ years", "10+ years"] },
  { label: "Availability", options: ["Any availability", "Available now", "This week", "This month"] },
  { label: "Language", options: ["Any language", "English", "Hindi", "Arabic", "Tamil"] },
  { label: "Service type", options: ["All services", "One-time", "Monthly retainer", "Project based"] },
] as const;

export default function ProfessionalSearch() {
  return (
    <section className="border-y border-slate-200 bg-slate-50/80 px-5 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-4 shadow-xl shadow-slate-200/50">
        <div className="grid gap-3 lg:grid-cols-[1.35fr_repeat(3,1fr)]">
          <label className="relative block">
            <span className="sr-only">Search professionals</span>
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
            <input
              placeholder="Search by name, service, country, or qualification"
              className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-11 pr-4 text-sm font-medium text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#002BFF] focus:ring-4 focus:ring-blue-100"
            />
          </label>

          {filters.slice(0, 3).map((filter) => (
            <label key={filter.label} className="block">
              <span className="sr-only">{filter.label}</span>
              <select className="h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 outline-none transition focus:border-[#002BFF] focus:ring-4 focus:ring-blue-100">
                {filter.options.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </label>
          ))}
        </div>

        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-[repeat(4,1fr)_auto_auto]">
          {filters.slice(3).map((filter) => (
            <label key={filter.label} className="block">
              <span className="sr-only">{filter.label}</span>
              <select className="h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 outline-none transition focus:border-[#002BFF] focus:ring-4 focus:ring-blue-100">
                {filter.options.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </label>
          ))}
          <button className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 transition hover:border-blue-200 hover:text-[#002BFF]">
            <SlidersHorizontal className="h-4 w-4" />
            More filters
          </button>
          <button className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-slate-100 px-4 text-sm font-semibold text-slate-600 transition hover:bg-slate-200">
            <RotateCcw className="h-4 w-4" />
            Clear all
          </button>
        </div>

        <div className="mt-4 flex items-center gap-2 text-sm font-medium text-slate-500">
          <Filter className="h-4 w-4 text-[#002BFF]" />
          1,240 verified professionals across finance, tax, compliance, and funding.
        </div>
      </div>
    </section>
  );
}
