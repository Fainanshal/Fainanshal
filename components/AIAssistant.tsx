"use client";

import { Bot, CheckCircle2, Send, Sparkles } from "lucide-react";
import { MotionDiv, MotionSection } from "@/components/motion";

export default function AIAssistant({ compact = false }: { compact?: boolean }) {
  const content = (
    <div className="rounded-[1.6rem] border border-slate-200 bg-white p-4 shadow-2xl shadow-blue-950/10">
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#2952FF] text-white">
            <Bot className="h-5 w-5" />
          </span>
          <div>
            <p className="text-sm font-semibold text-slate-950">Fainanshal AI</p>
            <p className="text-xs text-slate-500">Compliance copilot online</p>
          </div>
        </div>
        <Sparkles className="h-5 w-5 text-purple-500" />
      </div>
      <div className="space-y-3 py-4">
        <div className="rounded-2xl bg-slate-100 p-3 text-sm leading-6 text-slate-700">
          What should I prioritize before the next board update?
        </div>
        <div className="rounded-2xl bg-gradient-to-br from-[#2952FF] to-indigo-600 p-3 text-sm leading-6 text-white">
          File GST reconciliation, approve payroll, and review the cash runway change from the AWS renewal.
        </div>
      </div>
      <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-2">
        <CheckCircle2 className="h-4 w-4 text-emerald-500" />
        <span className="flex-1 text-xs font-medium text-slate-500">Draft a founder-ready action plan</span>
        <Send className="h-4 w-4 text-[#2952FF]" />
      </div>
    </div>
  );

  if (compact) {
    return (
      <MotionDiv
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-8 left-5 right-5 z-10 mx-auto max-w-sm sm:left-auto sm:right-8"
      >
        {content}
      </MotionDiv>
    );
  }

  return (
    <MotionSection
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      className="mx-auto grid max-w-7xl gap-8 px-5 py-20 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8"
    >
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#2952FF]">AI Assistant</p>
        <h2 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
          Board-level finance answers without dashboard archaeology.
        </h2>
        <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">
          Ask for compliance gaps, cash runway, vendor exposure, tax reminders,
          and founder-ready summaries. The integration layer is structured for
          future product APIs and secure document intelligence.
        </p>
      </div>
      {content}
    </MotionSection>
  );
}
