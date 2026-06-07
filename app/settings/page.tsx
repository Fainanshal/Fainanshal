import Link from "next/link";

const preferenceGroups = [
  {
    title: "Company Profile",
    description: "Keep client-facing business details current across invoices, filings, and reports.",
    fields: ["Legal name", "GSTIN", "PAN", "Registered address"],
  },
  {
    title: "Compliance",
    description: "Control reminders, review thresholds, and the monthly filing workflow.",
    fields: ["GST reminder day", "Income tax review", "Approval limit", "Document retention"],
  },
  {
    title: "AI Assistant",
    description: "Tune how the finance copilot summarizes tasks and drafts compliance responses.",
    fields: ["Response tone", "Source citations", "Auto summaries", "Risk alerts"],
  },
];

const integrations = [
  { name: "Bank sync", status: "Connected", tone: "text-emerald-300" },
  { name: "Accounting ledger", status: "Review", tone: "text-amber-300" },
  { name: "Tax portal", status: "Connected", tone: "text-cyan-300" },
];

export default function SettingsPage() {
  return (
    <main className="min-h-screen bg-[#050816] px-6 py-8 text-white lg:px-8">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8">
        <nav className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-emerald-400 text-sm font-black text-slate-950 shadow-lg shadow-cyan-500/20">
              F
            </span>
            <span className="text-xl font-semibold tracking-tight">Fainanshal</span>
          </Link>
          <Link
            href="/"
            className="rounded-full border border-white/15 px-5 py-2 text-sm font-semibold text-white transition hover:border-cyan-300/60 hover:bg-white/10"
          >
            Back home
          </Link>
        </nav>

        <header className="grid gap-6 border-b border-white/10 pb-8 lg:grid-cols-[1fr_24rem] lg:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
              Settings
            </p>
            <h1 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">
              Workspace controls
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
              Configure the financial workspace, compliance cadence, and AI
              assistance preferences used across Fainanshal.
            </p>
          </div>

          <section className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
            <p className="text-sm text-slate-400">Current plan</p>
            <div className="mt-3 flex items-end justify-between gap-4">
              <div>
                <p className="text-2xl font-black">Professional</p>
                <p className="mt-1 text-sm text-slate-400">18 active workflows</p>
              </div>
              <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-300">
                Active
              </span>
            </div>
          </section>
        </header>

        <section className="grid gap-4 lg:grid-cols-3">
          {preferenceGroups.map((group) => (
            <article
              key={group.title}
              className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur"
            >
              <h2 className="text-xl font-bold">{group.title}</h2>
              <p className="mt-3 min-h-20 text-sm leading-6 text-slate-400">
                {group.description}
              </p>
              <div className="mt-6 space-y-3">
                {group.fields.map((field) => (
                  <label
                    key={field}
                    className="flex items-center justify-between gap-4 rounded-xl bg-slate-900/80 px-4 py-3 text-sm text-slate-200"
                  >
                    <span>{field}</span>
                    <input
                      type="checkbox"
                      defaultChecked
                      className="h-4 w-4 accent-cyan-300"
                    />
                  </label>
                ))}
              </div>
            </article>
          ))}
        </section>

        <section className="grid gap-4 lg:grid-cols-[1fr_24rem]">
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-xl font-bold">Notification Rules</h2>
                <p className="mt-2 text-sm text-slate-400">
                  Choose where priority finance events should be sent.
                </p>
              </div>
              <button className="rounded-full bg-cyan-300 px-5 py-2 text-sm font-bold text-slate-950 transition hover:bg-cyan-200">
                Save changes
              </button>
            </div>

            <div className="mt-6 grid gap-3 md:grid-cols-3">
              {["Email", "SMS", "In-app"].map((channel) => (
                <label
                  key={channel}
                  className="flex items-center justify-between rounded-xl border border-white/10 bg-slate-950/60 px-4 py-4 text-sm font-semibold"
                >
                  <span>{channel}</span>
                  <input
                    type="checkbox"
                    defaultChecked={channel !== "SMS"}
                    className="h-4 w-4 accent-emerald-300"
                  />
                </label>
              ))}
            </div>
          </div>

          <aside className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
            <h2 className="text-xl font-bold">Integrations</h2>
            <div className="mt-5 space-y-3">
              {integrations.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between rounded-xl bg-slate-900/80 px-4 py-3 text-sm"
                >
                  <span className="text-slate-200">{item.name}</span>
                  <span className={`font-semibold ${item.tone}`}>
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </aside>
        </section>
      </div>
    </main>
  );
}
