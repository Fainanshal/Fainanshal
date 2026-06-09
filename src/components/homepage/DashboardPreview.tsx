const panels = [
  "Business overview",
  "Service requests",
  "Compliance deadlines",
  "Funding readiness",
  "Documents",
  "Professional assignments",
];

export default function DashboardPreview() {
  return (
    <section id="dashboard-preview" className="bg-slate-50 px-5 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#2952FF]">Dashboard preview</p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950">One place to track business support work.</h2>
        </div>
        <div className="border border-slate-200 bg-white p-5 shadow-xl shadow-slate-950/[0.05]">
          <div className="grid gap-4 lg:grid-cols-[0.75fr_1.25fr]">
            <aside className="border border-slate-200 p-4">
              <p className="text-sm font-semibold text-slate-500">Placeholder dashboard menu</p>
              <div className="mt-4 space-y-2">
                {panels.slice(0, 4).map((panel) => (
                  <div key={panel} className="border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700">
                    {panel}
                  </div>
                ))}
              </div>
            </aside>
            <div className="grid gap-4 sm:grid-cols-2">
              {panels.map((panel) => (
                <article key={panel} className="border border-slate-200 p-4">
                  <h3 className="font-semibold text-slate-950">{panel}</h3>
                  <p className="mt-8 text-sm leading-6 text-slate-600">Placeholder metric, status, or task preview.</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
