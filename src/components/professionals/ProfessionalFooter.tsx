import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

const footerGroups = [
  { title: "For Businesses", links: ["Browse Professionals", "Get Matched", "Compliance Support", "Funding Advisory"] },
  { title: "For Professionals", links: ["Join Network", "Verification", "Professional Dashboard", "Partner Guidelines"] },
  { title: "Company", links: ["About", "Contact", "Careers", "Trust"] },
  { title: "Resources", links: ["Guides", "Templates", "Tax Calendar", "Startup Library"] },
] as const;

export default function ProfessionalFooter() {
  return (
    <footer className="bg-[#06132F] px-5 py-14 text-white sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.1fr_2fr_1fr]">
        <div>
          <Link href="/" className="text-2xl font-semibold tracking-tight">
            Fainanshal
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-6 text-slate-300">
            Premium finance, compliance, and growth infrastructure for businesses
            that need trusted professional execution.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {footerGroups.map((group) => (
            <div key={group.title}>
              <h3 className="text-sm font-semibold text-white">{group.title}</h3>
              <div className="mt-4 grid gap-3">
                {group.links.map((link) => (
                  <Link key={link} href="/contact" className="text-sm text-slate-300 transition hover:text-white">
                    {link}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white">Contact Us</h3>
          <div className="mt-4 grid gap-3 text-sm text-slate-300">
            <span className="inline-flex items-center gap-2">
              <Mail className="h-4 w-4" />
              hello@fainanshal.com
            </span>
            <span className="inline-flex items-center gap-2">
              <Phone className="h-4 w-4" />
              +91 00000 00000
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              India, UAE, UK
            </span>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-12 max-w-7xl border-t border-white/10 pt-6 text-sm text-slate-400">
        &copy; 2026 Fainanshal. All rights reserved.
      </div>
    </footer>
  );
}
