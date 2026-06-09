import Link from "next/link";

const resources = ["Startup guide", "Compliance checklist", "Funding preparation", "Business templates"];

export default function Resources() {
  return (
    <section id="resources" className="bg-slate-50 px-5 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#2952FF]">Resources</p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950">Guides and templates for business decisions.</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-4">
          {resources.map((resource) => (
            <article key={resource} className="border border-slate-200 bg-white p-5">
              <h3 className="text-lg font-semibold text-slate-950">{resource}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">Placeholder resource summary.</p>
              <Link href="/resources" className="mt-6 inline-flex text-sm font-semibold text-[#2952FF]">
                View resource
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
