import LinkedInFeed from "@/components/LinkedInFeed";

export default function ResourcesPage() {
  return (
    <main>
      <section className="mx-auto max-w-7xl px-5 pb-6 pt-24 sm:px-6 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#2952FF]">Resources</p>
        <h1 className="mt-4 max-w-4xl text-5xl font-semibold tracking-tight text-slate-950 sm:text-6xl">
          Founder playbooks, finance insights, and product updates.
        </h1>
      </section>
      <LinkedInFeed />
    </main>
  );
}
