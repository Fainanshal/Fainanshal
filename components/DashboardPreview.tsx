"use client";

import {
  Activity,
  ArrowUpRight,
  BarChart3,
  Bell,
  Bot,
  Building2,
  CircleDollarSign,
  Gauge,
  Landmark,
  ReceiptText,
  ShieldCheck,
  Users,
} from "lucide-react";
import { useState } from "react";
import { MotionDiv } from "@/components/motion";

const tabs = ["Founder", "Professional", "Admin"] as const;

const metrics = [
  { label: "Revenue", value: "$482.6k", icon: CircleDollarSign, tone: "text-emerald-600" },
  { label: "Expenses", value: "$119.4k", icon: ReceiptText, tone: "text-rose-500" },
  { label: "Cash Flow", value: "+$84.2k", icon: Activity, tone: "text-blue-600" },
  { label: "Compliance Score", value: "97%", icon: Gauge, tone: "text-indigo-600" },
];

const dashboardCopy = {
  Founder: ["GST filing due in 4 days", "Payroll approved for 18 employees", "Trademark response drafted"],
  Professional: ["42 client tasks reconciled", "12 review notes ready", "Partner marketplace lead assigned"],
  Admin: ["118 active companies", "98.2% SLA performance", "Risk queue down 21%"],
};

export default function DashboardPreview() {
  const [active, setActive] = useState<(typeof tabs)[number]>("Founder");

  return (
    <MotionDiv
      initial={{ opacity: 0, y: 26, rotateX: 5 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7 }}
      className="glass relative overflow-hidden rounded-[2rem] p-4 sm:p-5"
    >
      <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-r from-[#2952FF]/15 via-indigo-400/20 to-purple-300/25" />
      <div className="relative rounded-[1.5rem] border border-slate-200/70 bg-white p-4 shadow-2xl shadow-blue-950/10">
        <div className="flex flex-col gap-4 border-b border-slate-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">Founder OS</p>
            <h2 className="mt-1 text-xl font-semibold text-slate-950">Live financial command center</h2>
          </div>
          <div className="grid grid-cols-3 rounded-full bg-slate-100 p-1">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActive(tab)}
                className={`rounded-full px-3 py-2 text-xs font-semibold transition ${
                  active === tab ? "bg-white text-[#2952FF] shadow-sm" : "text-slate-500"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((metric) => (
            <MotionDiv
              key={metric.label}
              whileHover={{ y: -4 }}
              className="rounded-2xl border border-slate-100 bg-slate-50/80 p-4"
            >
              <metric.icon className={`h-5 w-5 ${metric.tone}`} />
              <p className="mt-5 text-xs font-medium text-slate-500">{metric.label}</p>
              <p className="mt-1 text-2xl font-semibold tracking-tight text-slate-950">{metric.value}</p>
            </MotionDiv>
          ))}
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-slate-950">Analytics</p>
                <p className="text-xs text-slate-500">Revenue, burn, and runway forecast</p>
              </div>
              <BarChart3 className="h-5 w-5 text-[#2952FF]" />
            </div>
            <div className="flex h-44 items-end gap-2">
              {[42, 58, 52, 76, 66, 88, 74, 96, 82, 100, 91, 108].map((height, index) => (
                <span
                  key={height + index}
                  className="chart-bar flex-1 rounded-t-xl bg-gradient-to-t from-[#2952FF] to-purple-300"
                  style={{ height: `${height}%`, animationDelay: `${index * 130}ms` }}
                />
              ))}
            </div>
          </div>

          <div className="grid gap-3">
            <div className="rounded-3xl border border-slate-100 bg-slate-950 p-5 text-white shadow-xl shadow-slate-950/15">
              <div className="flex items-center justify-between">
                <Bot className="h-5 w-5 text-blue-300" />
                <ArrowUpRight className="h-4 w-4 text-slate-400" />
              </div>
              <p className="mt-4 text-sm font-semibold">AI Insights</p>
              <p className="mt-2 text-sm leading-6 text-slate-300">
                Reduce Q3 burn by 9% by moving vendor renewals into annual terms.
              </p>
            </div>
            <div className="rounded-3xl border border-slate-100 bg-white p-5">
              <p className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-950">
                <Bell className="h-4 w-4 text-[#2952FF]" />
                Upcoming Deadlines
              </p>
              {dashboardCopy[active].map((item) => (
                <div key={item} className="flex items-center gap-3 border-t border-slate-100 py-3 text-sm text-slate-600">
                  <span className="h-2 w-2 rounded-full bg-[#2952FF]" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {[
            { label: "Professional dashboard", icon: Users },
            { label: "Admin dashboard", icon: Building2 },
            { label: "Bank-grade controls", icon: Landmark },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-white p-4 text-sm font-semibold text-slate-700">
              <item.icon className="h-5 w-5 text-[#2952FF]" />
              {item.label}
              <ShieldCheck className="ml-auto h-4 w-4 text-emerald-500" />
            </div>
          ))}
        </div>
      </div>
    </MotionDiv>
  );
}
