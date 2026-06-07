"use client";

import { Globe2, MapPin, Plane, ShieldCheck } from "lucide-react";
import { MotionDiv, MotionSection } from "@/components/motion";

const hubs = [
  { city: "New York", x: "28%", y: "38%" },
  { city: "London", x: "48%", y: "31%" },
  { city: "Dubai", x: "58%", y: "47%" },
  { city: "Singapore", x: "76%", y: "61%" },
];

export default function GlobalExpansion() {
  return (
    <MotionSection
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      className="overflow-hidden bg-slate-950 py-24 text-white"
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-blue-300">Global Expansion</p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            Launch across markets with one financial operating layer.
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-300">
            Fainanshal is designed for founders expanding from local compliance
            into global entity readiness, advisory coordination, and investor
            reporting.
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {[
              { label: "Market readiness", icon: Plane },
              { label: "Entity controls", icon: ShieldCheck },
              { label: "Expert network", icon: Globe2 },
            ].map((item) => (
              <div key={item.label} className="rounded-2xl border border-white/10 bg-white/[0.06] p-4">
                <item.icon className="h-5 w-5 text-blue-300" />
                <p className="mt-4 text-sm font-semibold">{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative min-h-[22rem] rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/[0.09] to-white/[0.03] p-6 shadow-2xl shadow-blue-950/40">
          <div className="absolute inset-6 rounded-[1.5rem] border border-blue-300/10 bg-[radial-gradient(circle_at_center,rgba(41,82,255,0.28),transparent_62%)]" />
          <div className="absolute inset-8 rounded-full border border-blue-300/15" />
          <div className="absolute inset-16 rounded-full border border-purple-300/10" />
          <div className="absolute left-[8%] right-[8%] top-1/2 h-px bg-gradient-to-r from-transparent via-blue-300/50 to-transparent" />
          <div className="absolute bottom-[18%] left-[16%] right-[10%] h-px rotate-[-12deg] bg-gradient-to-r from-transparent via-purple-300/50 to-transparent" />
          {hubs.map((hub) => (
            <MotionDiv
              key={hub.city}
              animate={{ scale: [1, 1.14, 1] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute"
              style={{ left: hub.x, top: hub.y }}
            >
              <span className="relative flex h-4 w-4">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-300 opacity-60" />
                <span className="relative inline-flex h-4 w-4 rounded-full bg-white" />
              </span>
              <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-xs font-semibold backdrop-blur">
                <MapPin className="h-3 w-3" />
                {hub.city}
              </span>
            </MotionDiv>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
