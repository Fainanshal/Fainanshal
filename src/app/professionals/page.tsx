import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BriefcaseBusiness,
  LogIn,
  Menu,
  Sparkles,
} from "lucide-react";
import ExpertiseBrowse from "@/src/components/professionals/ExpertiseBrowse";
import FeaturedProfessionals from "@/src/components/professionals/FeaturedProfessionals";
import ProfessionalCTA from "@/src/components/professionals/ProfessionalCTA";
import ProfessionalFooter from "@/src/components/professionals/ProfessionalFooter";
import ProfessionalGrid from "@/src/components/professionals/ProfessionalGrid";
import ProfessionalHero from "@/src/components/professionals/ProfessionalHero";
import ProfessionalHowItWorks from "@/src/components/professionals/ProfessionalHowItWorks";
import ProfessionalSearch from "@/src/components/professionals/ProfessionalSearch";
import ProfessionalTestimonials from "@/src/components/professionals/ProfessionalTestimonials";
import TrustPanel from "@/src/components/professionals/TrustPanel";

export const metadata: Metadata = {
  title: "Professionals | Fainanshal",
  description:
    "Find verified CA, ACCA, CS, CMA, accounting, tax, compliance, and startup funding professionals for your business.",
};

const navItems = [
  { label: "Home", href: "/" },
  { label: "How We Help", href: "/services" },
  { label: "For Founders", href: "/#founder-journey" },
  { label: "For Businesses", href: "/#business-support" },
  { label: "Professionals", href: "/professionals" },
  { label: "Funding", href: "/#startup-funding" },
  { label: "Resources", href: "/resources" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

function AnnouncementBar() {
  return (
    <div className="bg-[#002BFF] px-5 py-3 text-center text-sm font-semibold leading-6 text-white sm:px-6 lg:px-8">
      Verified professionals for business setup, compliance, funding, and growth
      support
    </div>
  );
}

function MarketplaceNavbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-xl">
      <nav className="mx-auto flex min-h-20 max-w-7xl items-center justify-between gap-4 px-5 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#002BFF] text-sm font-bold text-white shadow-lg shadow-blue-600/20">
            F
          </span>
          <span className="text-xl font-semibold tracking-tight text-slate-950">
            Fainanshal
          </span>
        </Link>

        <div className="hidden items-center gap-5 xl:flex">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-sm font-semibold text-slate-600 transition hover:text-[#002BFF]"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-blue-200 hover:text-[#002BFF]"
          >
            <LogIn className="h-4 w-4" />
            Login
          </Link>
          <Link
            href="/professionals/join"
            className="inline-flex items-center gap-2 rounded-xl bg-[#002BFF] px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"
          >
            <Sparkles className="h-4 w-4" />
            Join as Professional
          </Link>
        </div>

          <Link
          href="/professionals/join"
          aria-label="Open contact options"
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-900 shadow-sm xl:hidden"
        >
          <Menu className="h-5 w-5" />
        </Link>
      </nav>
    </header>
  );
}

function ListingsWithTrust() {
  return (
    <section className="bg-slate-50 px-5 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 xl:grid-cols-[1fr_360px]">
        <ProfessionalGrid />
        <TrustPanel />
      </div>
    </section>
  );
}

export default function ProfessionalsPage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-white text-slate-950">
      <AnnouncementBar />
      <MarketplaceNavbar />
      <ProfessionalHero />
      <ProfessionalSearch />
      <FeaturedProfessionals />
      <ListingsWithTrust />
      <ExpertiseBrowse />
      <ProfessionalHowItWorks />
      <ProfessionalTestimonials />
      <section className="bg-white px-5 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-5 rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm md:flex-row md:items-center">
          <div className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-[#002BFF] shadow-sm">
              <BriefcaseBusiness className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-xl font-semibold text-slate-950">
                Need a curated shortlist instead?
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
                Share your requirement and Fainanshal will match you with
                verified professionals suited to your business stage.
              </p>
            </div>
          </div>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#002BFF] px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Request shortlist
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
      <ProfessionalCTA />
      <ProfessionalFooter />
    </main>
  );
}
