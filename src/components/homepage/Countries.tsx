const countries = ["India", "United States", "United Kingdom", "United Arab Emirates", "Singapore", "Canada"];

export default function Countries() {
  return (
    <section id="countries" className="mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:px-8">
      <div className="mb-10 max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#2952FF]">Countries we support</p>
        <h2 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950">Placeholder country coverage for business setup and growth.</h2>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {countries.map((country) => (
          <article key={country} className="border border-slate-200 bg-white p-5">
            <h3 className="font-semibold text-slate-950">{country}</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600">Placeholder country-specific support details.</p>
          </article>
        ))}
      </div>
    </section>
  );
}
