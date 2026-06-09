const journey = ["Idea", "Registration", "Setup", "Compliance", "Funding readiness", "Growth"];

export default function FounderJourney() {
  return (
    <section id="founder-journey" className="mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:px-8">
      <div className="mb-10 max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#2952FF]">Founder journey</p>
        <h2 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950">From idea to operating business.</h2>
      </div>
      <div className="grid gap-3 md:grid-cols-3 lg:grid-cols-6">
        {journey.map((item, index) => (
          <article key={item} className="border border-slate-200 bg-white p-5">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">Stage {index + 1}</span>
            <h3 className="mt-4 text-lg font-semibold text-slate-950">{item}</h3>
          </article>
        ))}
      </div>
    </section>
  );
}
