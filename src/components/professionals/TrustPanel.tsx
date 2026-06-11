import {
  BadgeCheck,
  BriefcaseBusiness,
  ClipboardCheck,
  FileCheck2,
  Globe2,
  Rocket,
} from "lucide-react";

const points = [
  { label: "Verified & Reviewed", icon: BadgeCheck },
  { label: "Business-Focused Support", icon: BriefcaseBusiness },
  { label: "Multi-country Expertise", icon: Globe2 },
  { label: "End-to-end Document Handling", icon: FileCheck2 },
  { label: "Compliance Assurance", icon: ClipboardCheck },
  { label: "Startup & Funding Support", icon: Rocket },
] as const;

export default function TrustPanel() {
  return (
    <aside className="rounded-2xl border border-slate-200 bg-[#06132F] p-6 text-white shadow-2xl shadow-slate-300/50 lg:sticky lg:top-24">
      <h2 className="text-2xl font-semibold tracking-tight">
        Why Businesses Choose Fainanshal Professionals
      </h2>
      <div className="mt-6 grid gap-3">
        {points.map((point) => {
          const Icon = point.icon;

          return (
            <div key={point.label} className="flex items-center gap-3 rounded-xl bg-white/10 p-3 ring-1 ring-white/10">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-[#002BFF]">
                <Icon className="h-5 w-5" />
              </span>
              <p className="text-sm font-semibold text-slate-100">{point.label}</p>
            </div>
          );
        })}
      </div>
    </aside>
  );
}
