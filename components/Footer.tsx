import Image from "next/image";
import Link from "next/link";

const links = [
  ["Services", "/services"],
  ["Community", "/community"],
  ["Global Expansion", "/global"],
  ["Pricing", "/pricing"],
  ["Professionals", "/professionals"],
  ["Resources", "/resources"],
  ["About", "/about"],
  ["Contact", "/contact"],
] as const;

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 sm:px-6 lg:grid-cols-[1fr_auto] lg:px-8">
        <div>
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/fainanshal-logo.png"
              alt="Fainanshal logo"
              width={42}
              height={42}
              className="h-10 w-10 rounded-2xl object-cover"
            />
            <span className="text-xl font-semibold tracking-tight text-slate-950">Fainanshal</span>
          </Link>
          <p className="mt-4 max-w-lg text-sm leading-6 text-slate-600">
            AI fintech SaaS for compliance, accounting, operations, and global
            growth infrastructure.
          </p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-3">
          {links.map(([label, href]) => (
            <Link key={href} href={href} className="text-sm font-semibold text-slate-600 hover:text-[#2952FF]">
              {label}
            </Link>
          ))}
        </div>
      </div>
      <div className="border-t border-slate-100 px-5 py-6 text-center text-sm text-slate-500">
        © 2026 Fainanshal. Built for modern founders.
      </div>
    </footer>
  );
}
