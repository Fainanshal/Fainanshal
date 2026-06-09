import { Calculator, FileCheck2, Landmark, ReceiptText, Scale, TrendingUp } from "lucide-react";

const services = [
  { title: "Business registration", icon: Landmark },
  { title: "Accounting", icon: Calculator },
  { title: "Tax", icon: ReceiptText },
  { title: "Compliance", icon: FileCheck2 },
  { title: "Advisory", icon: Scale },
  { title: "Growth support", icon: TrendingUp },
];

export default function BusinessSupport() {
  return (
    <section id="business-support" className="bg-white px-5 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#2952FF]">Business support</p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950">Core services for starting and managing a business.</h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article key={service.title} className="flex items-start gap-4 border border-slate-200 p-5">
              <service.icon className="h-6 w-6 text-[#2952FF]" />
              <div>
                <h3 className="font-semibold text-slate-950">{service.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">Placeholder service description and expected outcome.</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
