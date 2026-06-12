"use client";

import Link from "next/link";
import { FormEvent, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  BarChart3,
  Building2,
  Check,
  ChevronDown,
  CircleDollarSign,
  ClipboardCheck,
  FileCheck2,
  Globe2,
  GraduationCap,
  Headphones,
  HeartPulse,
  Landmark,
  LockKeyhole,
  Mail,
  MapPin,
  Phone,
  Rocket,
  Scale,
  ShieldCheck,
  Star,
  UserRound,
} from "lucide-react";

const qualifications = [
  { label: "CA", icon: BadgeCheck },
  { label: "ACCA", icon: CircleDollarSign },
  { label: "CMA", icon: BarChart3 },
  { label: "CS", icon: FileCheck2 },
  { label: "CPA", icon: GraduationCap },
  { label: "Accountant", icon: UserRound },
  { label: "Lawyer", icon: Scale },
  { label: "Startup Advisor", icon: Rocket },
  { label: "Tax Consultant", icon: Landmark },
] as const;

const experienceOptions = [
  { label: "0-2 years", icon: ClipboardCheck },
  { label: "2-5 years", icon: Rocket },
  { label: "5-10 years", icon: ClockIcon },
  { label: "10+ years", icon: Star },
] as const;

const industries = [
  { label: "Manufacturing", icon: Building2 },
  { label: "IT", icon: Globe2 },
  { label: "Startups", icon: Rocket },
  { label: "Real Estate", icon: Landmark },
  { label: "Healthcare", icon: HeartPulse },
  { label: "Education", icon: GraduationCap },
] as const;

const services = [
  "Business Setup",
  "Accounting",
  "GST & Tax Advisory",
  "UAE VAT",
  "UK Accounting",
  "Compliance",
  "Startup Funding",
  "Virtual CFO",
] as const;

type RegistrationForm = {
  fullName: string;
  email: string;
  mobile: string;
  country: string;
  city: string;
  bio: string;
  language: string;
  availability: string;
};

function ClockIcon(props: React.ComponentProps<"svg">) {
  return <ClipboardCheck {...props} />;
}

function SelectableCard({
  active,
  children,
  onClick,
}: {
  active: boolean;
  children: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex min-h-16 items-center gap-3 rounded-xl border bg-white p-4 text-left text-sm font-semibold transition ${
        active
          ? "border-[#002BFF] shadow-lg shadow-blue-100 ring-4 ring-blue-50"
          : "border-slate-200 shadow-sm hover:border-blue-200 hover:shadow-md"
      }`}
    >
      {children}
    </button>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-slate-950">{label}</span>
      <div className="mt-2">{children}</div>
    </label>
  );
}

function TextInput(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className="h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm font-medium text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-[#002BFF] focus:ring-4 focus:ring-blue-100"
    />
  );
}

function SelectInput(props: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div className="relative">
      <select
        {...props}
        className="h-12 w-full appearance-none rounded-xl border border-slate-200 bg-white px-4 pr-10 text-sm font-medium text-slate-700 outline-none transition focus:border-[#002BFF] focus:ring-4 focus:ring-blue-100"
      />
      <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
    </div>
  );
}

export default function ProfessionalRegistration() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [form, setForm] = useState<RegistrationForm>({
    fullName: "",
    email: "",
    mobile: "",
    country: "",
    city: "",
    bio: "",
    language: "English",
    availability: "Available this week",
  });
  const [selectedQualification, setSelectedQualification] = useState("CA");
  const [selectedExperience, setSelectedExperience] = useState("2-5 years");
  const [selectedIndustries, setSelectedIndustries] = useState<string[]>(["Startups"]);
  const [selectedServices, setSelectedServices] = useState<string[]>(["Accounting"]);

  const completion = useMemo(() => {
    const filled = [
      form.fullName,
      form.email,
      form.mobile,
      form.country,
      form.city,
      selectedQualification,
      selectedExperience,
      selectedIndustries.length ? "yes" : "",
      selectedServices.length ? "yes" : "",
      agreed ? "yes" : "",
    ].filter(Boolean).length;

    return Math.round((filled / 10) * 100);
  }, [agreed, form, selectedExperience, selectedIndustries.length, selectedQualification, selectedServices.length]);

  function updateField(field: keyof RegistrationForm, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function toggleValue(value: string, values: string[], setter: (next: string[]) => void) {
    setter(values.includes(value) ? values.filter((item) => item !== value) : [...values, value]);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (step < 3) {
      setStep((current) => current + 1);
      return;
    }

    if (!agreed) {
      return;
    }

    const payload = {
      ...form,
      qualification: selectedQualification,
      experience: selectedExperience,
      industries: selectedIndustries,
      services: selectedServices,
      submittedAt: new Date().toISOString(),
    };

    window.localStorage.setItem("fainanshal-professional-registration", JSON.stringify(payload));
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <main className="min-h-screen bg-slate-50 px-5 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-2xl shadow-slate-200/70">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
            <Check className="h-8 w-8" />
          </div>
          <h1 className="mt-6 text-3xl font-semibold tracking-tight text-slate-950">
            Registration Submitted
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-slate-600">
            Thanks, {form.fullName || "there"}. Your professional profile draft
            has been saved and our team can now review your details for
            verification.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/professionals/verify"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#002BFF] px-5 py-3 text-sm font-semibold text-white"
            >
              Continue to Verification
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/professionals"
              className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-800"
            >
              Back to Marketplace
            </Link>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setStep(1);
              }}
              className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-800"
            >
              Edit Details
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen overflow-hidden bg-slate-50 text-slate-950">
      <header className="border-b border-slate-200 bg-white/95 px-5 py-5 backdrop-blur sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <Link href="/professionals" className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#002BFF] text-sm font-bold text-white shadow-lg shadow-blue-600/20">
              F
            </span>
            <span className="text-xl font-semibold tracking-tight">Fainanshal</span>
          </Link>
          <div className="flex items-center gap-3 text-sm">
            <span className="hidden text-slate-600 sm:inline">Already have an account?</span>
            <Link
              href="/professionals/verify"
              className="hidden font-semibold text-[#002BFF] sm:inline"
            >
              Continue verification
            </Link>
            <Link
              href="/contact"
              className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 font-semibold text-[#002BFF] shadow-sm"
            >
              Log in
            </Link>
          </div>
        </div>
      </header>

      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-10 sm:px-6 lg:grid-cols-[0.72fr_1.28fr] lg:px-8 lg:py-12">
        <aside className="relative rounded-3xl bg-gradient-to-b from-blue-50 to-white p-6 shadow-sm lg:p-8">
          <Link
            href="/professionals"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#002BFF]"
          >
            <ArrowLeft className="h-4 w-4" />
            Professionals marketplace
          </Link>
          <div className="mt-8 inline-flex rounded-full bg-blue-100 px-3 py-1 text-xs font-bold uppercase tracking-wide text-[#002BFF]">
            Step {step} of 3
          </div>
          <h1 className="mt-5 text-4xl font-semibold tracking-tight text-slate-950">
            Join Fainanshal as a <span className="text-[#002BFF]">Professional</span>
          </h1>
          <p className="mt-5 text-base leading-7 text-slate-600">
            Create your profile, highlight your expertise, and start connecting
            with businesses looking for verified finance and compliance support.
          </p>

          <div className="mt-8 grid gap-5">
            {[
              {
                title: "Verified Professionals",
                body: "Build trust with a reviewed profile and clear service tags.",
                icon: ShieldCheck,
              },
              {
                title: "Global Opportunities",
                body: "Work with clients and businesses across multiple countries.",
                icon: Globe2,
              },
              {
                title: "Grow Your Practice",
                body: "Expand your network, recurring work, and advisory income.",
                icon: BarChart3,
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div key={item.title} className="flex items-start gap-4">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-[#002BFF] shadow-sm">
                    <Icon className="h-6 w-6" />
                  </span>
                  <div>
                    <h2 className="font-semibold text-slate-950">{item.title}</h2>
                    <p className="mt-1 text-sm leading-6 text-slate-600">{item.body}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-10 rounded-3xl bg-white p-6 shadow-xl shadow-blue-100">
            <div className="flex items-start gap-4">
              <div className="text-5xl font-semibold leading-none text-[#002BFF]">&quot;</div>
              <div>
                <p className="text-sm leading-6 text-slate-700">
                  Fainanshal helped me connect with business clients and grow my
                  practice beyond boundaries.
                </p>
                <div className="mt-4 flex gap-1 text-amber-400">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-4 text-sm font-semibold text-slate-700">
                  Priya Mehta, Tax Consultant
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 flex items-center gap-4 rounded-2xl bg-white/80 p-4">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-[#002BFF]">
              <Headphones className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-semibold text-slate-950">Need help?</p>
              <p className="text-xs leading-5 text-slate-500">Our support team is here to help you.</p>
              <Link href="/contact" className="text-sm font-semibold text-[#002BFF]">
                Contact Support
              </Link>
              <Link href="/professionals/verify" className="mt-1 block text-sm font-semibold text-[#002BFF]">
                Continue Verification
              </Link>
            </div>
          </div>
        </aside>

        <form onSubmit={handleSubmit} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-2xl shadow-slate-200/70 sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight">Professional Registration</h2>
              <p className="mt-2 text-sm text-slate-500">Complete your profile in three quick steps.</p>
            </div>
            <div className="rounded-2xl bg-slate-50 px-4 py-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Profile completion</p>
              <p className="mt-1 text-xl font-semibold text-[#002BFF]">{completion}%</p>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-3 items-start gap-3">
            {["Basic Information", "Professional Details", "Verification"].map((label, index) => {
              const itemStep = index + 1;
              const active = step >= itemStep;

              return (
                <button
                  type="button"
                  key={label}
                  onClick={() => setStep(itemStep)}
                  className="flex flex-col items-center gap-2 text-center"
                >
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold ${
                      active ? "bg-[#002BFF] text-white" : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {itemStep}
                  </span>
                  <span className="text-xs font-semibold text-slate-700 sm:text-sm">{label}</span>
                </button>
              );
            })}
          </div>

          {step === 1 ? (
            <div className="mt-8 grid gap-5">
              <div className="grid gap-5 md:grid-cols-2">
                <Field label="Full Name">
                  <TextInput
                    value={form.fullName}
                    onChange={(event) => updateField("fullName", event.target.value)}
                    placeholder="Enter your full name"
                    required
                  />
                </Field>
                <Field label="Email">
                  <TextInput
                    type="email"
                    value={form.email}
                    onChange={(event) => updateField("email", event.target.value)}
                    placeholder="Enter your email address"
                    required
                  />
                </Field>
                <Field label="Mobile Number">
                  <div className="flex overflow-hidden rounded-xl border border-slate-200 focus-within:border-[#002BFF] focus-within:ring-4 focus-within:ring-blue-100">
                    <span className="inline-flex items-center gap-2 border-r border-slate-200 bg-white px-3 text-sm font-semibold">
                      IN +91
                    </span>
                    <input
                      value={form.mobile}
                      onChange={(event) => updateField("mobile", event.target.value)}
                      placeholder="Enter mobile number"
                      className="h-12 min-w-0 flex-1 px-4 text-sm font-medium outline-none"
                      required
                    />
                  </div>
                </Field>
                <Field label="Country">
                  <SelectInput
                    value={form.country}
                    onChange={(event) => updateField("country", event.target.value)}
                    required
                  >
                    <option value="">Select country</option>
                    <option>India</option>
                    <option>United Arab Emirates</option>
                    <option>United Kingdom</option>
                    <option>Singapore</option>
                    <option>United States</option>
                  </SelectInput>
                </Field>
                <Field label="City">
                  <TextInput
                    value={form.city}
                    onChange={(event) => updateField("city", event.target.value)}
                    placeholder="Enter city"
                    required
                  />
                </Field>
              </div>

              <div>
                <p className="text-sm font-semibold text-slate-950">Qualification</p>
                <div className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                  {qualifications.map((qualification) => {
                    const Icon = qualification.icon;

                    return (
                      <SelectableCard
                        key={qualification.label}
                        active={selectedQualification === qualification.label}
                        onClick={() => setSelectedQualification(qualification.label)}
                      >
                        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-[#002BFF]">
                          <Icon className="h-5 w-5" />
                        </span>
                        {qualification.label}
                      </SelectableCard>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : null}

          {step === 2 ? (
            <div className="mt-8 grid gap-7">
              <div>
                <p className="text-sm font-semibold text-slate-950">Experience</p>
                <div className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                  {experienceOptions.map((experience) => {
                    const Icon = experience.icon;

                    return (
                      <SelectableCard
                        key={experience.label}
                        active={selectedExperience === experience.label}
                        onClick={() => setSelectedExperience(experience.label)}
                      >
                        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-cyan-50 text-cyan-600">
                          <Icon className="h-5 w-5" />
                        </span>
                        {experience.label}
                      </SelectableCard>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="text-sm font-semibold text-slate-950">
                  Industry Expertise <span className="font-normal text-slate-500">(Select all that apply)</span>
                </p>
                <div className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                  {industries.map((industry) => {
                    const Icon = industry.icon;

                    return (
                      <SelectableCard
                        key={industry.label}
                        active={selectedIndustries.includes(industry.label)}
                        onClick={() => toggleValue(industry.label, selectedIndustries, setSelectedIndustries)}
                      >
                        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-[#002BFF]">
                          <Icon className="h-5 w-5" />
                        </span>
                        {industry.label}
                      </SelectableCard>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="text-sm font-semibold text-slate-950">
                  Services <span className="font-normal text-slate-500">(Select all that apply)</span>
                </p>
                <div className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                  {services.map((service) => (
                    <SelectableCard
                      key={service}
                      active={selectedServices.includes(service)}
                      onClick={() => toggleValue(service, selectedServices, setSelectedServices)}
                    >
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                        <Check className="h-4 w-4" />
                      </span>
                      {service}
                    </SelectableCard>
                  ))}
                </div>
              </div>
            </div>
          ) : null}

          {step === 3 ? (
            <div className="mt-8 grid gap-5">
              <div className="grid gap-5 md:grid-cols-2">
                <Field label="Primary Language">
                  <SelectInput value={form.language} onChange={(event) => updateField("language", event.target.value)}>
                    <option>English</option>
                    <option>Hindi</option>
                    <option>Arabic</option>
                    <option>Tamil</option>
                    <option>Malayalam</option>
                  </SelectInput>
                </Field>
                <Field label="Availability">
                  <SelectInput value={form.availability} onChange={(event) => updateField("availability", event.target.value)}>
                    <option>Available now</option>
                    <option>Available this week</option>
                    <option>Available this month</option>
                    <option>Limited availability</option>
                  </SelectInput>
                </Field>
              </div>

              <Field label="Professional Summary">
                <textarea
                  value={form.bio}
                  onChange={(event) => updateField("bio", event.target.value)}
                  placeholder="Tell businesses what you help with, your strongest expertise, and your ideal client profile."
                  className="min-h-32 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-[#002BFF] focus:ring-4 focus:ring-blue-100"
                />
              </Field>

              <div className="grid gap-3 rounded-2xl bg-slate-50 p-5 md:grid-cols-2">
                <div className="flex items-center gap-3 text-sm text-slate-600">
                  <Mail className="h-4 w-4 text-[#002BFF]" />
                  {form.email || "Email pending"}
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-600">
                  <Phone className="h-4 w-4 text-[#002BFF]" />
                  {form.mobile || "Mobile pending"}
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-600">
                  <MapPin className="h-4 w-4 text-[#002BFF]" />
                  {[form.city, form.country].filter(Boolean).join(", ") || "Location pending"}
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-600">
                  <BadgeCheck className="h-4 w-4 text-[#002BFF]" />
                  {selectedQualification} - {selectedExperience}
                </div>
              </div>

              <label className="flex items-start gap-3 text-sm leading-6 text-slate-600">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(event) => setAgreed(event.target.checked)}
                  className="mt-1 h-4 w-4 rounded border-slate-300 text-[#002BFF]"
                />
                <span>
                  I agree to the <Link href="/contact" className="font-semibold text-[#002BFF]">Terms of Service</Link> and{" "}
                  <Link href="/contact" className="font-semibold text-[#002BFF]">Privacy Policy</Link>.
                </span>
              </label>
            </div>
          ) : null}

          <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
            <button
              type="button"
              onClick={() => setStep((current) => Math.max(1, current - 1))}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 disabled:cursor-not-allowed disabled:opacity-40"
              disabled={step === 1}
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </button>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#002BFF] px-8 py-3 text-sm font-semibold text-white shadow-xl shadow-blue-600/20 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
              disabled={step === 3 && !agreed}
            >
              {step === 3 ? "Submit Registration" : "Continue"}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-8 flex items-center justify-center gap-2 text-sm text-slate-500">
            <LockKeyhole className="h-4 w-4" />
            Your information is secure and used only for professional verification.
          </div>
        </form>
      </section>
    </main>
  );
}
