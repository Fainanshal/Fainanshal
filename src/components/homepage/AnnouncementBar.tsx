import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

export default function AnnouncementBar() {
  return (
    <section className="border-b border-slate-200 bg-slate-950 px-5 py-2 text-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-center gap-2 text-center text-sm sm:flex-row">
        <span className="inline-flex items-center gap-2 font-medium">
          <Sparkles className="h-4 w-4 text-blue-300" />
          Verified professionals for setup, compliance, funding, and growth
        </span>
        <Link href="/professionals" className="inline-flex items-center gap-1 font-semibold text-blue-200">
          Browse experts
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
