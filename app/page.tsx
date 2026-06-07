const features = [
  {
    title: "GST Filing",
    description:
      "Automated GST return preparation, reconciliation, and filing support for growing businesses.",
    accent: "from-cyan-400 to-blue-500",
  },
  {
    title: "Income Tax",
    description:
      "AI-assisted tax planning, documentation, and return workflows for individuals and companies.",
    accent: "from-emerald-400 to-teal-500",
  },
  {
    title: "Accounting",
    description:
      "Real-time bookkeeping, ledgers, reports, and financial insights in one secure workspace.",
    accent: "from-violet-400 to-fuchsia-500",
  },
  {
    title: "AI Assistant",
    description:
      "Ask finance questions, review compliance tasks, and get instant guidance from your AI copilot.",
    accent: "from-amber-300 to-orange-500",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#050816] text-white">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-cyan-500/20 blur-3xl animate-pulse" />
        <div className="absolute right-0 top-40 h-80 w-80 rounded-full bg-violet-500/20 blur-3xl animate-pulse [animation-delay:700ms]" />
        <div className="absolute bottom-0 left-0 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl animate-pulse [animation-delay:1200ms]" />
      </div>

      <nav className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6 lg:px-8">
        <a href="#" className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-emerald-400 text-sm font-black text-slate-950 shadow-lg shadow-cyan-500/20">
            F
          </span>
          <span className="text-xl font-semibold tracking-tight">
            Fainanshal
          </span>
        </a>

        <div className="hidden items-center gap-8 text-sm font-medium text-slate-300 md:flex">
          <a className="transition hover:text-white" href="#features">
            Services
          </a>
          <a className="transition hover:text-white" href="#platform">
            Platform
          </a>
          <a className="transition hover:text-white" href="#contact">
            Contact
          </a>
        </div>

        <a
          href="#contact"
          className="hidden rounded-full border border-white/15 px-5 py-2 text-sm font-semibold text-white transition hover:border-cyan-300/60 hover:bg-white/10 md:inline-flex"
        >
          Talk to us
        </a>
      </nav>

      <section className="relative z-10 mx-auto grid min-h-[calc(100vh-88px)] w-full max-w-7xl items-center gap-12 px-6 pb-16 pt-8 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
        <div className="max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-cyan-300/20 bg-white/5 px-4 py-2 text-sm text-cyan-100 shadow-2xl shadow-cyan-950/30 backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-emerald-300 shadow-[0_0_18px_rgba(110,231,183,0.9)]" />
            AI finance operations for modern teams
          </div>

          <h1 className="text-balance text-5xl font-black leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-7xl">
            AI Powered Financial Platform
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
            Fainanshal brings accounting, taxation, GST filing, income tax,
            and compliance services into one intelligent platform built for
            faster decisions and cleaner financial operations.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="#contact"
              className="group inline-flex items-center justify-center rounded-full bg-gradient-to-r from-cyan-400 via-emerald-400 to-lime-300 px-7 py-4 text-sm font-bold text-slate-950 shadow-2xl shadow-cyan-500/25 transition duration-300 hover:-translate-y-1 hover:shadow-cyan-400/40"
            >
              Get Started
              <span className="ml-2 transition group-hover:translate-x-1">
                -&gt;
              </span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-7 py-4 text-sm font-bold text-white backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-white/30 hover:bg-white/10"
            >
              Contact Us
            </a>
          </div>
        </div>

        <div id="platform" className="relative mx-auto w-full max-w-xl lg:max-w-none">
          <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-r from-cyan-500/20 via-violet-500/20 to-emerald-500/20 blur-2xl" />
          <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-slate-950/80 p-5 shadow-2xl shadow-black/50 backdrop-blur">
            <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-slate-500">
                  Overview
                </p>
                <p className="mt-1 text-lg font-semibold">Compliance cockpit</p>
              </div>
              <div className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-300">
                Live
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                <p className="text-sm text-slate-400">Monthly accuracy</p>
                <p className="mt-3 text-4xl font-black">98.7%</p>
                <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full w-[88%] rounded-full bg-gradient-to-r from-cyan-300 to-emerald-300" />
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                <p className="text-sm text-slate-400">Tasks automated</p>
                <p className="mt-3 text-4xl font-black">1.2k</p>
                <div className="mt-4 flex gap-2">
                  <span className="h-8 flex-1 rounded-lg bg-cyan-300/80" />
                  <span className="h-8 flex-1 rounded-lg bg-emerald-300/70" />
                  <span className="h-8 flex-1 rounded-lg bg-violet-300/70" />
                </div>
              </div>
            </div>

            <div className="mt-4 space-y-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
              {["GST reconciliation ready", "Income tax review queued", "Books synced with AI insights"].map(
                (item) => (
                  <div
                    key={item}
                    className="flex items-center justify-between rounded-xl bg-slate-900/80 px-4 py-3 text-sm text-slate-200"
                  >
                    <span>{item}</span>
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-300 shadow-[0_0_16px_rgba(110,231,183,0.8)]" />
                  </div>
                ),
              )}
            </div>
          </div>
        </div>
      </section>

      <section
        id="features"
        className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-20 lg:px-8"
      >
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
              Services
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Financial workflows, accelerated by AI
            </h2>
          </div>
          <p className="max-w-xl text-slate-400">
            Stay audit-ready with connected workflows for filing, tax,
            bookkeeping, and advisory support.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="group rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur transition duration-300 hover:-translate-y-2 hover:border-white/20 hover:bg-white/[0.07]"
            >
              <div
                className={`mb-6 h-12 w-12 rounded-2xl bg-gradient-to-br ${feature.accent} shadow-lg transition duration-300 group-hover:scale-110`}
              />
              <h3 className="text-xl font-bold">{feature.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-400">
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
