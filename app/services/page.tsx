import AIAssistant from "@/components/AIAssistant";
import Services from "@/components/Services";

export default function ServicesPage() {
  return (
    <main>
      <section className="mx-auto max-w-7xl px-5 pb-6 pt-24 sm:px-6 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#2952FF]">Platform</p>
        <h1 className="mt-4 max-w-4xl text-5xl font-semibold tracking-tight text-slate-950 sm:text-6xl">
          Finance operations, compliance, and advisory in one modern workspace.
        </h1>
      </section>
      <Services />
      <AIAssistant />
    </main>
  );
}
