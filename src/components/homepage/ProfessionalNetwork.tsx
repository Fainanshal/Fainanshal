import { BadgeCheck, BriefcaseBusiness, MessageSquare, UsersRound } from "lucide-react";

const features = [
  { title: "Verified experts", icon: BadgeCheck },
  { title: "Service matching", icon: BriefcaseBusiness },
  { title: "Client collaboration", icon: MessageSquare },
  { title: "Network growth", icon: UsersRound },
];

export default function ProfessionalNetwork() {
  return (
    <section id="professional-network" className="mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:px-8">
      <div className="mb-10 max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#2952FF]">Professional network</p>
        <h2 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950">A managed network for business service professionals.</h2>
      </div>
      <div className="grid gap-4 md:grid-cols-4">
        {features.map((feature) => (
          <article key={feature.title} className="border border-slate-200 bg-white p-5">
            <feature.icon className="h-6 w-6 text-[#2952FF]" />
            <h3 className="mt-8 text-lg font-semibold text-slate-950">{feature.title}</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600">Placeholder professional network feature.</p>
          </article>
        ))}
      </div>
    </section>
  );
}
