import Link from "next/link";

export default function CTA() {
  return (
    <section className="px-5 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl bg-[#2952FF] px-6 py-14 text-center text-white sm:px-10">
        <h2 className="mx-auto max-w-3xl text-4xl font-semibold tracking-tight">Ready to build your business support system?</h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-blue-50">
          Get matched with verified professionals for business setup, compliance,
          accounting, tax, funding readiness, and ongoing growth support.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/professionals" className="rounded-lg bg-white px-5 py-3 text-sm font-semibold text-slate-950">
            Browse Professionals
          </Link>
          <Link href="/contact" className="rounded-lg border border-white/40 px-5 py-3 text-sm font-semibold text-white">
            Book Consultation
          </Link>
        </div>
      </div>
    </section>
  );
}
