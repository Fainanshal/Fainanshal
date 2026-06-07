import { Mail, MapPin, Phone } from "lucide-react";

export default function ContactPage() {
  return (
    <main className="bg-white">
      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-24 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#2952FF]">Contact</p>
          <h1 className="mt-4 text-5xl font-semibold tracking-tight text-slate-950 sm:text-6xl">
            Build your finance stack with Fainanshal.
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-600">
            Tell us where you are in the founder journey. We will map the right
            compliance, accounting, and growth infrastructure.
          </p>
          <div className="mt-8 space-y-4 text-sm font-semibold text-slate-700">
            <p className="flex items-center gap-3"><Mail className="h-5 w-5 text-[#2952FF]" /> hello@fainanshal.com</p>
            <p className="flex items-center gap-3"><Phone className="h-5 w-5 text-[#2952FF]" /> +1 (555) 010-2048</p>
            <p className="flex items-center gap-3"><MapPin className="h-5 w-5 text-[#2952FF]" /> US-style remote-first advisory desk</p>
          </div>
        </div>
        <form className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-2xl shadow-blue-950/10">
          {["Name", "Work email", "Company", "What do you need help with?"].map((label) => (
            <label key={label} className="mb-4 block text-sm font-semibold text-slate-700">
              {label}
              <input
                className="mt-2 h-12 w-full rounded-2xl border border-slate-200 px-4 outline-none transition focus:border-[#2952FF] focus:ring-4 focus:ring-blue-100"
                placeholder={label}
              />
            </label>
          ))}
          <button className="mt-2 w-full rounded-full bg-[#2952FF] px-5 py-4 text-sm font-semibold text-white shadow-xl shadow-blue-600/25">
            Book Consultation
          </button>
        </form>
      </section>
    </main>
  );
}
