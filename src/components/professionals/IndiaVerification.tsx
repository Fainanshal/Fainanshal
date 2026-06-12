"use client";

import Link from "next/link";
import { ChangeEvent, FormEvent, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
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
  LockKeyhole,
  Rocket,
  ShieldCheck,
  Star,
  UploadCloud,
  X,
} from "lucide-react";

const identityDocuments = [
  {
    id: "pan-identity",
    title: "PAN Card",
    note: "Recommended",
    description: "Upload clear copy of your PAN card.",
  },
  {
    id: "aadhaar",
    title: "Aadhaar Card",
    note: "",
    description: "Upload clear copy of your Aadhaar card.",
  },
  {
    id: "passport",
    title: "Passport",
    note: "",
    description: "Upload clear copy of your passport.",
  },
  {
    id: "driving-license",
    title: "Driving License",
    note: "",
    description: "Upload clear copy of your driving license.",
  },
] as const;

const educationDocuments = [
  "Bachelor's Degree",
  "Master's Degree",
  "Other Certifications",
  "Additional Certificates",
] as const;

const workDocuments = [
  "Resume / CV",
  "Experience Letter",
  "Relieving Letter",
  "Other Documents",
] as const;

const benefits = [
  { title: "Secure & Encrypted", text: "Your data is protected with secure document handling.", icon: LockKeyhole },
  { title: "Trusted Platform", text: "Verified professionals get more clients and projects.", icon: ShieldCheck },
  { title: "Fast Verification", text: "Get verified within 24-48 hours on average.", icon: Clock3 },
  { title: "Global Opportunities", text: "Access clients and projects across the world.", icon: Globe2 },
  { title: "Secure Payments", text: "Receive payments directly in your bank account.", icon: FileCheck2 },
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
    text: "Identity verified. Professional credentials verified. Global opportunities unlocked.",
    icon: Check,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
  },
  {
    title: "Rejected",
    text: "Some documents require correction. You will be notified via email.",
    icon: X,
    color: "text-red-600",
    bg: "bg-red-50",
  },
] as const;

const badges = [
  { title: "Verified Professional", text: "Credentials verified by Fainanshal.", icon: ShieldCheck },
  { title: "Top Rated Professional", text: "Rating above 4.8 from clients.", icon: Star },
  { title: "International Professional", text: "Works with clients worldwide.", icon: Globe2 },
  { title: "Premium Professional", text: "Subscription member.", icon: Gem },
  { title: "Startup Specialist", text: "Experienced with startups and SMEs.", icon: Rocket },
] as const;

type UploadState = Record<string, string[]>;

function UploadButton({
  id,
  label = "Upload Document",
  uploads,
  onUpload,
  onRemove,
}: {
  id: string;
  label?: string;
  uploads: string[];
  onUpload: (id: string, event: ChangeEvent<HTMLInputElement>) => void;
  onRemove: (id: string, file: string) => void;
}) {
  return (
    <div>
      <label className="mt-4 inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#002BFF] px-4 py-2 text-xs font-semibold text-[#002BFF] transition hover:bg-blue-50">
        <UploadCloud className="h-4 w-4" />
        {label}
        <input
          type="file"
          multiple
          onChange={(event) => onUpload(id, event)}
          className="sr-only"
        />
      </label>
      <p className="mt-2 text-xs text-slate-500">JPG, PNG, PDF (Max 5MB)</p>
      {uploads.length ? (
        <div className="mt-3 grid gap-2">
          {uploads.map((file) => (
            <div key={file} className="flex items-center justify-between gap-2 rounded-lg bg-slate-50 px-3 py-2 text-xs">
              <span className="min-w-0 truncate text-slate-700">{file}</span>
              <button type="button" onClick={() => onRemove(id, file)} aria-label={`Remove ${file}`}>
                <X className="h-3.5 w-3.5 text-slate-400" />
              </button>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}

function Sidebar() {
  return (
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
          Verification helps us maintain trust, ensure quality, and unlock the
          best opportunities for you.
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
  );
}

export default function IndiaVerification() {
  const [selectedIdentity, setSelectedIdentity] = useState("pan-identity");
  const [uploads, setUploads] = useState<UploadState>({});
  const [membershipNumber, setMembershipNumber] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const readyToSubmit = useMemo(() => {
    const hasIdentity = (uploads[selectedIdentity] || []).length > 0;
    const hasPan = (uploads.panTax || []).length > 0;
    const hasMembership = (uploads.icaiMembership || []).length > 0;
    const hasCop = (uploads.copCertificate || []).length > 0;
    const hasEducation = educationDocuments.some((item) => (uploads[item] || []).length > 0);

    return hasIdentity && hasPan && hasMembership && hasCop && hasEducation && confirmed;
  }, [confirmed, selectedIdentity, uploads]);

  function handleUpload(id: string, event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files || []).map((file) => file.name);

    if (!files.length) {
      return;
    }

    setUploads((current) => ({ ...current, [id]: [...(current[id] || []), ...files] }));
  }

  function removeUpload(id: string, file: string) {
    setUploads((current) => ({
      ...current,
      [id]: (current[id] || []).filter((item) => item !== file),
    }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!readyToSubmit) {
      return;
    }

    window.localStorage.setItem(
      "fainanshal-india-verification",
      JSON.stringify({
        country: "India",
        selectedIdentity,
        membershipNumber,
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
            India Verification Submitted
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-slate-600">
            Your India-specific verification documents have been saved for
            review. We will notify you after the credential check is complete.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/professionals" className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#002BFF] px-5 py-3 text-sm font-semibold text-white">
              Browse Marketplace
              <ArrowRight className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-800"
            >
              Review Documents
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
                AS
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
        <Sidebar />

        <div className="grid gap-6">
          <form onSubmit={handleSubmit} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-200/60 sm:p-8 lg:p-10">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h1 className="text-3xl font-semibold tracking-tight text-slate-950">
                  Professional Verification <span className="text-[#002BFF]">(India)</span>
                </h1>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  Upload the required documents to verify your identity and
                  professional credentials.
                </p>
              </div>
              <Link
                href="/professionals/verify"
                className="inline-flex w-fit items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm"
              >
                India
                <ChevronDown className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-6 flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 px-4 py-3 text-sm text-slate-700">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#002BFF]" />
              You&apos;ve selected India. Please upload documents as per Indian
              regulatory requirements.
            </div>

            <section className="mt-8">
              <h2 className="text-lg font-semibold text-slate-950">1. Identity Documents (India)</h2>
              <p className="mt-1 text-sm text-slate-500">Upload any one valid identity proof.</p>
              <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {identityDocuments.map((doc) => (
                  <article
                    key={doc.id}
                    className={`rounded-2xl border bg-white p-4 text-center transition ${
                      selectedIdentity === doc.id
                        ? "border-[#002BFF] shadow-lg shadow-blue-100 ring-4 ring-blue-50"
                        : "border-slate-200"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedIdentity(doc.id)}
                      className="mx-auto flex h-5 w-5 items-center justify-center rounded-full border border-slate-300"
                      aria-label={`Select ${doc.title}`}
                    >
                      {selectedIdentity === doc.id ? <span className="h-2.5 w-2.5 rounded-full bg-[#002BFF]" /> : null}
                    </button>
                    <div className="mx-auto mt-5 flex h-16 w-16 items-center justify-center rounded-xl bg-blue-50 text-[#002BFF]">
                      <IdCard className="h-8 w-8" />
                    </div>
                    <h3 className="mt-4 font-semibold text-slate-950">{doc.title}</h3>
                    {doc.note ? <p className="mt-1 text-xs font-semibold text-emerald-600">({doc.note})</p> : null}
                    <p className="mt-4 text-xs leading-5 text-slate-500">{doc.description}</p>
                    <UploadButton
                      id={doc.id}
                      uploads={uploads[doc.id] || []}
                      onUpload={handleUpload}
                      onRemove={removeUpload}
                    />
                  </article>
                ))}
              </div>
            </section>

            <section className="mt-8">
              <h2 className="text-lg font-semibold text-slate-950">2. Tax Identifications (India)</h2>
              <p className="mt-1 text-sm text-slate-500">Upload your tax identification document.</p>
              <div className="mt-5 grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
                <article className="rounded-2xl border border-slate-200 bg-white p-5">
                  <div className="flex gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#002BFF]">
                      <IdCard className="h-7 w-7" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-950">
                        PAN Card <span className="text-xs font-semibold text-red-500">(Mandatory)</span>
                      </h3>
                      <p className="mt-2 text-sm text-slate-500">Upload your PAN card.</p>
                      <UploadButton
                        id="panTax"
                        uploads={uploads.panTax || []}
                        onUpload={handleUpload}
                        onRemove={removeUpload}
                      />
                    </div>
                  </div>
                </article>
                <div className="rounded-2xl border border-blue-100 bg-blue-50/50 p-5">
                  <div className="flex gap-3">
                    <Info className="h-5 w-5 shrink-0 text-[#002BFF]" />
                    <div>
                      <h3 className="font-semibold text-slate-950">Why PAN is Mandatory?</h3>
                      <p className="mt-3 text-sm leading-6 text-slate-600">
                        PAN is required for tax compliance and maintaining
                        transparency in all financial transactions in India.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section className="mt-8">
              <h2 className="text-lg font-semibold text-slate-950">3. Professional Credentials</h2>
              <p className="mt-1 text-sm text-slate-500">Upload your professional membership and registration documents.</p>
              <div className="mt-5 grid gap-4 rounded-2xl border border-slate-200 bg-white p-5 lg:grid-cols-3">
                <div className="flex gap-4">
                  <FileBadge2 className="h-10 w-10 shrink-0 text-[#002BFF]" />
                  <div>
                    <h3 className="font-semibold text-slate-950">ICAI Membership Certificate</h3>
                    <p className="mt-2 text-sm text-slate-500">Upload your ICAI membership certificate.</p>
                    <UploadButton
                      id="icaiMembership"
                      uploads={uploads.icaiMembership || []}
                      onUpload={handleUpload}
                      onRemove={removeUpload}
                    />
                  </div>
                </div>
                <div className="flex gap-4">
                  <FileCheck2 className="h-10 w-10 shrink-0 text-[#002BFF]" />
                  <div>
                    <h3 className="font-semibold text-slate-950">COP Certificate</h3>
                    <p className="mt-2 text-sm text-slate-500">Upload your Certificate of Practice.</p>
                    <UploadButton
                      id="copCertificate"
                      uploads={uploads.copCertificate || []}
                      onUpload={handleUpload}
                      onRemove={removeUpload}
                    />
                  </div>
                </div>
                <label className="block">
                  <span className="font-semibold text-slate-950">Membership Number</span>
                  <span className="mt-2 block text-sm text-slate-500">Enter your ICAI membership number.</span>
                  <input
                    value={membershipNumber}
                    onChange={(event) => setMembershipNumber(event.target.value)}
                    placeholder="Enter Membership Number"
                    className="mt-4 h-12 w-full rounded-xl border border-slate-200 px-4 text-sm outline-none transition focus:border-[#002BFF] focus:ring-4 focus:ring-blue-100"
                  />
                  <span className="mt-2 block text-xs text-slate-500">e.g., 123456</span>
                </label>
              </div>
            </section>

            <section className="mt-8">
              <h2 className="text-lg font-semibold text-slate-950">4. Educational Documents</h2>
              <p className="mt-1 text-sm text-slate-500">Upload your educational qualification documents.</p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                {educationDocuments.map((item) => (
                  <article key={item} className="rounded-xl border border-slate-200 bg-white p-4">
                    <div className="flex items-start gap-3">
                      <GraduationCap className="h-5 w-5 text-[#002BFF]" />
                      <div>
                        <h3 className="text-sm font-semibold text-slate-950">{item}</h3>
                        <UploadButton
                          id={item}
                          label="Upload Document"
                          uploads={uploads[item] || []}
                          onUpload={handleUpload}
                          onRemove={removeUpload}
                        />
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className="mt-8">
              <h2 className="text-lg font-semibold text-slate-950">5. Work Experience</h2>
              <p className="mt-1 text-sm text-slate-500">Upload documents that support your work experience and professional background.</p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                {workDocuments.map((item) => (
                  <article key={item} className="rounded-xl border border-slate-200 bg-white p-4">
                    <div className="flex items-start gap-3">
                      <FileText className="h-5 w-5 text-[#002BFF]" />
                      <div>
                        <h3 className="text-sm font-semibold text-slate-950">{item}</h3>
                        <UploadButton
                          id={item}
                          label="Upload Document"
                          uploads={uploads[item] || []}
                          onUpload={handleUpload}
                          onRemove={removeUpload}
                        />
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <div className="mt-8 grid gap-5 lg:grid-cols-[1fr_auto_auto] lg:items-end">
              <div className="rounded-2xl border border-blue-100 bg-blue-50/60 p-5">
                <div className="flex gap-3">
                  <LockKeyhole className="h-8 w-8 shrink-0 text-[#002BFF]" />
                  <div>
                    <h3 className="font-semibold text-slate-950">Your information is secure</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      We use bank-level encryption to keep your information safe and secure.
                    </p>
                  </div>
                </div>
              </div>
              <Link
                href="/professionals/verify"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-7 py-3 text-sm font-semibold text-slate-700"
              >
                <ArrowLeft className="h-4 w-4" />
                Back
              </Link>
              <button
                type="submit"
                disabled={!readyToSubmit}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#002BFF] px-7 py-3 text-sm font-semibold text-white shadow-xl shadow-blue-600/20 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
              >
                Submit for Verification
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <label className="mt-4 flex items-start gap-3 text-sm leading-6 text-slate-600">
              <input
                type="checkbox"
                checked={confirmed}
                onChange={(event) => setConfirmed(event.target.checked)}
                className="mt-1 h-4 w-4 rounded border-slate-300 text-[#002BFF]"
              />
              <span>
                By submitting, you agree to our{" "}
                <Link href="/contact" className="font-semibold text-[#002BFF]">Terms of Service</Link> and{" "}
                <Link href="/contact" className="font-semibold text-[#002BFF]">Privacy Policy</Link>.
              </span>
            </label>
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
