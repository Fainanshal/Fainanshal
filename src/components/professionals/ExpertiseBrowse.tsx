import {
  BadgeDollarSign,
  BookOpenCheck,
  Calculator,
  Landmark,
  LineChart,
  ReceiptText,
  Scale,
  ShieldCheck,
  TrendingUp,
  WalletCards,
} from "lucide-react";

const expertise = [
  { label: "CA Services", icon: Calculator },
  { label: "ACCA Services", icon: BookOpenCheck },
  { label: "CS Services", icon: Scale },
  { label: "CMA Services", icon: LineChart },
  { label: "Accounting & Bookkeeping", icon: ReceiptText },
  { label: "GST & Tax Advisory", icon: BadgeDollarSign },
  { label: "UAE VAT Services", icon: Landmark },
  { label: "UK Accounting", icon: WalletCards },
  { label: "Startup Funding", icon: TrendingUp },
  { label: "Virtual CFO", icon: ShieldCheck },
] as const;

export default function ExpertiseBrowse() {
  return (
    <section className="bg-white px-5 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#002BFF]">
            Browse by Expertise
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">
            Find the exact support your business needs
          </h2>
        </div>

        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {expertise.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.label}
                className="group rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-100"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-[#002BFF] transition group-hover:bg-[#002BFF] group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="mt-4 block text-sm font-semibold text-slate-950">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
