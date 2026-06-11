import Link from "next/link";
import { ArrowRight, BriefcaseBusiness, UserRoundCheck } from "lucide-react";

export default function ProfessionalCTA() {
  return (
    <section className="bg-slate-50 px-5 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-2">
        <div className="rounded-2xl bg-[#002BFF] p-8 text-white shadow-2xl shadow-blue-200">
          <UserRoundCheck className="h-9 w-9" />
          <h2 className="mt-5 text-3xl font-semibold tracking-tight">
            Join India&apos;s Trusted Network of Finance & Compliance Professionals
          </h2>
          <Link
            href="/professionals/join"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#002BFF] transition hover:bg-blue-50"
          >
            Join as Professional
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/60">
          <BriefcaseBusiness className="h-9 w-9 text-[#002BFF]" />
          <h2 className="mt-5 text-3xl font-semibold tracking-tight text-slate-950">
            Need Expert Support for Your Business?
          </h2>
          <p className="mt-4 text-sm leading-6 text-slate-600">
            Tell us your requirement and Fainanshal will shortlist professionals
            matched to your country, industry, timeline, and budget.
          </p>
          <Link
            href="/contact"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            Get Matched Now
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
