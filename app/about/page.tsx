import Community from "@/components/Community";

export default function AboutPage() {
  return (
    <main className="bg-white">
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-6 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#2952FF]">About</p>
        <h1 className="mt-4 max-w-4xl text-5xl font-semibold tracking-tight text-slate-950 sm:text-6xl">
          Fainanshal is the AI operating layer for founder finance.
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">
          We combine compliance, accounting, legal, payroll, and growth
          infrastructure into a premium SaaS experience for ambitious companies.
        </p>
      </section>
      <Community />
    </main>
  );
}
