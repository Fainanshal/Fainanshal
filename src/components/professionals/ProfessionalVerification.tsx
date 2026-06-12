"use client";

import Link from "next/link";
import { ChangeEvent, FormEvent, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Check,
  ChevronDown,
  CircleAlert,
  Clock3,
  FileBadge2,
  FileCheck2,
  FileText,
  Gem,
  Globe2,
  GraduationCap,
  Headphones,
  IdCard,
  Info,
  Landmark,
  LockKeyhole,
  Rocket,
  ShieldCheck,
  Star,
  UploadCloud,
  X,
} from "lucide-react";

const countries = [
  "India",
  "United Arab Emirates",
  "United Kingdom",
  "United States",
  "Canada",
  "Singapore",
  "Germany",
  "Netherlands",
  "New Zealand",
  "France",
  "Ireland",
  "Qatar",
  "Saudi Arabia",
  "Hong Kong",
  "Spain",
  "Italy",
  "Other Countries",
] as const;

const documentCategories = [
  {
    id: "identity",
    title: "Identity Documents",
    description: "Upload passport, national ID, or other identity proof.",
    required: true,
    icon: IdCard,
  },
  {
    id: "tax",
    title: "Tax Identification",
    description: "Upload tax ID or related documents applicable in your country.",
    required: true,
    icon: FileText,
  },
  {
    id: "credentials",
    title: "Professional Credentials",
    description: "Upload membership certificates or professional licenses.",
    required: true,
    icon: FileBadge2,
  },
  {
    id: "education",
    title: "Educational Documents",
    description: "Upload degree certificates and other qualifications.",
    required: true,
    icon: GraduationCap,
  },
  {
    id: "work",
    title: "Work Experience",
    description: "Upload your resume, experience letters, or portfolio.",
    required: false,
    icon: FileCheck2,
  },
  {
    id: "banking",
    title: "Banking Information",
    description: "Provide bank details or payment accounts for receiving payments.",
    required: false,
    icon: Landmark,
  },
] as const;

const benefits = [
  { title: "Secure & Encrypted", text: "Your data is protected with secure document handling.", icon: LockKeyhole },
  { title: "Global Opportunities", text: "Work with clients and businesses worldwide.", icon: Globe2 },
  { title: "Fast Verification", text: "Get reviewed within 24-48 hours on average.", icon: Clock3 },
  { title: "International Payments", text: "Receive payments in your supported local currency.", icon: Rocket },
] as const;

const statusGuide = [
  {
    title: "Pending Verification",
    text: "Documents submitted. Verification in progress. Estimated time: 24-48 hours.",
    icon: Clock3,
    color: "text-amber-600",
    bg: "bg-amber-50",
  },
  {
    title: "Verified",
    text: "Identity and professional credentials approved. Global opportunities unlocked.",
    icon: Check,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
  },
  {
    title: "Rejected",
    text: "Some documents require correction. You will be notified by email.",
    icon: X,
    color: "text-red-600",
    bg: "bg-red-50",
  },
] as const;

const badges = [
  { title: "International Professional", text: "Works with clients worldwide.", icon: Globe2 },
  { title: "Top Rated Professional", text: "Rating above 4.8 from clients.", icon: Star },
  { title: "Verified Expert", text: "Credentials verified by Fainanshal.", icon: Award },
  { title: "Premium Professional", text: "Subscription member.", icon: Gem },
  { title: "Startup Specialist", text: "Experienced with startups and SMEs.", icon: Rocket },
] as const;

type UploadState = Record<string, string[]>;

export default function ProfessionalVerification() {
  const [country, setCountry] = useState("");
  const [openCategory, setOpenCategory] = useState("identity");
  const [uploads, setUploads] = useState<UploadState>({});
  const [confirmed, setConfirmed] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const requiredComplete = useMemo(
    () =>
      documentCategories
        .filter((category) => category.required)
        .every((category) => (uploads[category.id] || []).length > 0),
    [uploads],
  );

  function handleFiles(categoryId: string, event: ChangeEvent<HTMLInputElement>) {
    const names = Array.from(event.target.files || []).map((file) => file.name);

    if (!names.length) {
      return;
    }

    setUploads((current) => ({
      ...current,
      [categoryId]: [...(current[categoryId] || []), ...names],
    }));
  }

  function removeFile(categoryId: string, fileName: string) {
    setUploads((current) => ({
      ...current,
      [categoryId]: (current[categoryId] || []).filter((name) => name !== fileName),
    }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!country || !confirmed || !requiredComplete) {
      return;
    }

    window.localStorage.setItem(
      "fainanshal-professional-verification",
      JSON.stringify({
        country,
        uploads,
        status: "pending",
        submittedAt: new Date().toISOString(),
      }),
    );
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <main className="min-h-screen bg-slate-50 px-5 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-2xl shadow-slate-200/70">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
            <ShieldCheck className="h-8 w-8" />
          </div>
          <h1 className="mt-6 text-3xl font-semibold tracking-tight text-slate-950">
            Submitted for Verification
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-slate-600">
            Your documents have been saved for review. The Fainanshal team will
            verify your identity and professional credentials within 24-48 hours.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/professionals"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#002BFF] px-5 py-3 text-sm font-semibold text-white"
            >
              Browse Marketplace
              <ArrowRight className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-800"
            >
              Review Uploads
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 text-slate-950">
      <header className="border-b border-slate-200 bg-white px-5 py-5 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <Link href="/professionals" className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#002BFF] text-sm font-bold text-white shadow-lg shadow-blue-600/20">
              F
            </span>
            <span className="text-xl font-semibold tracking-tight">Fainanshal</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/contact" className="hidden items-center gap-2 text-sm font-semibold text-slate-700 sm:inline-flex">
              <Headphones className="h-4 w-4" />
              Need Help?
            </Link>
            <div className="flex items-center gap-3 rounded-full bg-slate-50 px-3 py-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-200 text-sm font-semibold">
                AR
              </span>
              <div className="hidden sm:block">
                <p className="text-sm font-semibold text-slate-950">Arjun Sharma</p>
                <p className="text-xs text-slate-500">Professional</p>
              </div>
              <ChevronDown className="h-4 w-4 text-slate-500" />
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-6 px-5 py-7 sm:px-6 lg:grid-cols-[300px_1fr] lg:px-8">
        <aside className="grid gap-5 lg:sticky lg:top-6 lg:self-start">
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="font-semibold text-slate-950">Registration Progress</h2>
            <div className="mt-5 grid gap-5">
              {[
                ["1", "Basic Information", "complete"],
                ["2", "Professional Details", "complete"],
                ["3", "Verification", "active"],
              ].map(([number, label, state]) => (
                <div key={label} className="flex items-start gap-3">
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-sm font-semibold ${
                      state === "active"
                        ? "border-[#002BFF] bg-[#002BFF] text-white"
                        : "border-emerald-100 bg-emerald-50 text-emerald-600"
                    }`}
                  >
                    {state === "complete" ? <Check className="h-4 w-4" /> : number}
                  </span>
                  <div>
                    <p className={`text-sm font-semibold ${state === "active" ? "text-[#002BFF]" : "text-slate-700"}`}>
                      {label}
                    </p>
                    {state === "active" ? (
                      <p className="mt-1 text-xs leading-5 text-slate-500">
                        Verify your identity and professional credentials.
                      </p>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-5 w-5 text-[#002BFF]" />
              <h2 className="font-semibold text-slate-950">Why Verification?</h2>
            </div>
            <p className="mt-4 text-sm leading-6 text-slate-600">
              Verification helps us maintain trust, ensure quality, and unlock
              global opportunities for you.
            </p>
            <div className="mt-5 grid gap-4">
              {benefits.map((benefit) => {
                const Icon = benefit.icon;

                return (
                  <div key={benefit.title} className="flex gap-3">
                    <Icon className="mt-0.5 h-5 w-5 shrink-0 text-[#002BFF]" />
                    <div>
                      <p className="text-sm font-semibold text-slate-950">{benefit.title}</p>
                      <p className="mt-1 text-xs leading-5 text-slate-500">{benefit.text}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="font-semibold text-slate-950">Verification Status Guide</h2>
            <div className="mt-5 grid gap-5">
              {statusGuide.map((status) => {
                const Icon = status.icon;

                return (
                  <div key={status.title} className="flex gap-3">
                    <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${status.bg} ${status.color}`}>
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-slate-950">{status.title}</p>
                      <p className="mt-1 text-xs leading-5 text-slate-500">{status.text}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <Headphones className="h-5 w-5 text-[#002BFF]" />
              <h2 className="font-semibold text-slate-950">Need Assistance?</h2>
            </div>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Our support team is here to help you with the verification process.
            </p>
            <Link href="/contact" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#002BFF]">
              Contact Support
              <ArrowRight className="h-4 w-4" />
            </Link>
          </section>
        </aside>

        <div className="grid gap-6">
          <form onSubmit={handleSubmit} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-200/60 sm:p-8 lg:p-10">
            <div>
              <h1 className="text-3xl font-semibold tracking-tight text-slate-950">
                Professional Verification
              </h1>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Upload documents to verify your identity and professional credentials.
              </p>
            </div>

            <section className="mt-8">
              <label className="block">
                <span className="text-sm font-semibold text-slate-950">
                  Select Your Country <span className="text-red-500">*</span>
                </span>
                <span className="mt-1 block text-sm text-slate-500">
                  This helps us show the correct documents required for your location.
                </span>
                <div className="relative mt-4 max-w-xl">
                  <Globe2 className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#002BFF]" />
                  <select
                    value={country}
                    onChange={(event) => setCountry(event.target.value)}
                    required
                    className="h-14 w-full appearance-none rounded-xl border border-slate-200 bg-white pl-12 pr-12 text-sm font-semibold text-slate-700 outline-none transition focus:border-[#002BFF] focus:ring-4 focus:ring-blue-100"
                  >
                    <option value="">Select your country</option>
                    {countries.map((item) => (
                      <option key={item}>{item}</option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                </div>
              </label>
            </section>

            <section className="mt-7 rounded-2xl border border-slate-200 bg-white p-5">
              <h2 className="font-semibold text-slate-950">Supported Countries</h2>
              <div className="mt-5 grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-4">
                {countries.map((item) => (
                  <button
                    type="button"
                    key={item}
                    onClick={() => setCountry(item)}
                    className={`flex items-center gap-3 rounded-lg px-2 py-1 text-left text-sm font-medium transition ${
                      country === item ? "bg-blue-50 text-[#002BFF]" : "text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    <Globe2 className="h-4 w-4 text-[#002BFF]" />
                    {item}
                  </button>
                ))}
              </div>
              <div className="mt-5 flex items-start gap-2 rounded-xl bg-blue-50 px-4 py-3 text-sm text-slate-600">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#002BFF]" />
                Can&apos;t find your country? Select Other Countries and we&apos;ll guide you.
                <Link href="/professionals/verify/india" className="ml-auto hidden font-semibold text-[#002BFF] sm:inline">
                  India requirements
                </Link>
              </div>
              {country === "India" ? (
                <div className="mt-4 flex flex-col gap-3 rounded-xl border border-blue-100 bg-blue-50 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm font-semibold text-slate-950">
                      India-specific documents are available.
                    </p>
                    <p className="mt-1 text-sm text-slate-600">
                      Continue to PAN, ICAI, COP, education, and work experience uploads.
                    </p>
                  </div>
                  <Link
                    href="/professionals/verify/india"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#002BFF] px-5 py-3 text-sm font-semibold text-white"
                  >
                    Continue with India
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              ) : null}
            </section>

            <section className="mt-8">
              <h2 className="font-semibold text-slate-950">Document Categories</h2>
              <p className="mt-2 text-sm text-slate-500">
                Upload the required documents as per your country and profession.
              </p>

              <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200">
                {documentCategories.map((category) => {
                  const Icon = category.icon;
                  const files = uploads[category.id] || [];
                  const open = openCategory === category.id;

                  return (
                    <div key={category.id} className="border-b border-slate-200 last:border-b-0">
                      <button
                        type="button"
                        onClick={() => setOpenCategory(open ? "" : category.id)}
                        className="flex w-full items-center gap-4 bg-white p-4 text-left transition hover:bg-slate-50"
                      >
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#002BFF]">
                          <Icon className="h-5 w-5" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-sm font-semibold text-slate-950">{category.title}</span>
                          <span className="mt-1 block text-xs leading-5 text-slate-500">{category.description}</span>
                          {files.length ? (
                            <span className="mt-1 block text-xs font-semibold text-emerald-600">
                              {files.length} file{files.length > 1 ? "s" : ""} selected
                            </span>
                          ) : null}
                        </span>
                        <span
                          className={`rounded-lg px-3 py-1 text-xs font-semibold ${
                            category.required
                              ? "bg-amber-50 text-amber-700"
                              : "bg-slate-100 text-slate-500"
                          }`}
                        >
                          {category.required ? "Required" : "Optional"}
                        </span>
                        <ChevronDown className={`h-5 w-5 text-slate-500 transition ${open ? "rotate-180" : ""}`} />
                      </button>

                      {open ? (
                        <div className="border-t border-slate-100 bg-slate-50 p-4">
                          <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-blue-200 bg-white px-4 py-8 text-center transition hover:border-[#002BFF] hover:bg-blue-50/40">
                            <UploadCloud className="h-8 w-8 text-[#002BFF]" />
                            <span className="mt-3 text-sm font-semibold text-slate-950">
                              Upload files for {category.title}
                            </span>
                            <span className="mt-1 text-xs text-slate-500">
                              PDF, PNG, or JPG files are accepted for this demo flow.
                            </span>
                            <input
                              type="file"
                              multiple
                              onChange={(event) => handleFiles(category.id, event)}
                              className="sr-only"
                            />
                          </label>

                          {files.length ? (
                            <div className="mt-4 grid gap-2">
                              {files.map((file) => (
                                <div key={file} className="flex items-center justify-between gap-3 rounded-xl bg-white px-4 py-3 text-sm">
                                  <span className="min-w-0 truncate font-medium text-slate-700">{file}</span>
                                  <button
                                    type="button"
                                    onClick={() => removeFile(category.id, file)}
                                    className="text-slate-400 transition hover:text-red-500"
                                    aria-label={`Remove ${file}`}
                                  >
                                    <X className="h-4 w-4" />
                                  </button>
                                </div>
                              ))}
                            </div>
                          ) : null}
                        </div>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </section>

            <section className="mt-8 grid overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 md:grid-cols-[1.2fr_0.8fr]">
              <div className="p-5">
                <div className="flex items-center gap-3">
                  <Clock3 className="h-5 w-5 text-[#002BFF]" />
                  <h2 className="font-semibold text-slate-950">Verification Timeline</h2>
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  Once you submit all documents, our team will verify them. You
                  will receive an email notification with the status.
                </p>
              </div>
              <div className="border-t border-slate-200 bg-white p-5 md:border-l md:border-t-0">
                <p className="text-sm text-slate-500">Estimated Review Time</p>
                <p className="mt-2 text-2xl font-semibold text-[#002BFF]">24 - 48 Hours</p>
              </div>
            </section>

            {!requiredComplete ? (
              <div className="mt-5 flex items-start gap-2 rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-800">
                <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" />
                Upload at least one file for every required category before submitting.
              </div>
            ) : null}

            <label className="mt-8 flex items-start gap-3 text-sm leading-6 text-slate-600">
              <input
                type="checkbox"
                checked={confirmed}
                onChange={(event) => setConfirmed(event.target.checked)}
                className="mt-1 h-4 w-4 rounded border-slate-300 text-[#002BFF]"
              />
              <span>
                I confirm that all information provided is correct and the
                documents uploaded are genuine. I agree to the{" "}
                <Link href="/contact" className="font-semibold text-[#002BFF]">Terms of Service</Link> and{" "}
                <Link href="/contact" className="font-semibold text-[#002BFF]">Privacy Policy</Link>.
              </span>
            </label>

            <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
              <Link
                href="/professionals/join"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700"
              >
                <ArrowLeft className="h-4 w-4" />
                Back
              </Link>
              <button
                type="submit"
                disabled={!country || !confirmed || !requiredComplete}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#002BFF] px-7 py-3 text-sm font-semibold text-white shadow-xl shadow-blue-600/20 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
              >
                Submit for Verification
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </form>

          <section className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-semibold text-[#002BFF]">Verification Badges You Can Earn</h2>
            <p className="mt-2 text-sm text-slate-600">
              Earn badges after successful verification and grow your professional credibility.
            </p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
              {badges.map((badge) => {
                const Icon = badge.icon;

                return (
                  <div key={badge.title} className="rounded-xl border border-slate-200 bg-white p-4">
                    <Icon className="h-6 w-6 text-[#002BFF]" />
                    <h3 className="mt-3 text-sm font-semibold text-slate-950">{badge.title}</h3>
                    <p className="mt-2 text-xs leading-5 text-slate-500">{badge.text}</p>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
