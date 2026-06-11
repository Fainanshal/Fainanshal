const countries = [
  {
    name: "India",
    detail: "Company setup, GST, MCA compliance, bookkeeping, tax advisory, and funding readiness.",
  },
  {
    name: "United States",
    detail: "Cross-border accounting support, reporting preparation, startup finance, and advisor coordination.",
  },
  {
    name: "United Kingdom",
    detail: "UK accounting, bookkeeping, VAT workflows, payroll coordination, and compliance support.",
  },
  {
    name: "United Arab Emirates",
    detail: "UAE VAT, accounting, business setup support, documentation, and finance operations.",
  },
  {
    name: "Singapore",
    detail: "Entity support, accounting coordination, compliance planning, and growth advisory.",
  },
  {
    name: "Canada",
    detail: "Bookkeeping, reporting, tax coordination, and cross-border business support workflows.",
  },
];

export default function Countries() {
  return (
    <section id="countries" className="mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:px-8">
      <div className="mb-10 max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#2952FF]">Countries we support</p>
        <h2 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950">
          Multi-country support for business setup and growth.
        </h2>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {countries.map((country) => (
          <article key={country.name} className="border border-slate-200 bg-white p-5">
            <h3 className="font-semibold text-slate-950">{country.name}</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600">{country.detail}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
