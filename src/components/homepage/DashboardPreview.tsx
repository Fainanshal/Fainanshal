const panels = [
  {
    title: "Business overview",
    detail: "Track entity status, active services, assigned experts, and priority actions.",
  },
  {
    title: "Service requests",
    detail: "Open setup, accounting, tax, compliance, and advisory requests from one workspace.",
  },
  {
    title: "Compliance deadlines",
    detail: "See upcoming filings, document needs, and owner responsibilities before due dates.",
  },
  {
    title: "Funding readiness",
    detail: "Monitor pitch materials, financial files, diligence tasks, and advisor feedback.",
  },
  {
    title: "Documents",
    detail: "Keep registrations, tax files, statements, agreements, and compliance evidence organized.",
  },
  {
    title: "Professional assignments",
    detail: "Review matched professionals, engagement status, next steps, and delivery progress.",
  },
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
              <p className="text-sm font-semibold text-slate-500">Business workspace</p>
              <div className="mt-4 space-y-2">
                {panels.slice(0, 4).map((panel) => (
                  <div key={panel.title} className="border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700">
                    {panel.title}
                  </div>
                ))}
              </div>
            </aside>
            <div className="grid gap-4 sm:grid-cols-2">
              {panels.map((panel) => (
                <article key={panel.title} className="border border-slate-200 p-4">
                  <h3 className="font-semibold text-slate-950">{panel.title}</h3>
                  <p className="mt-8 text-sm leading-6 text-slate-600">{panel.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
