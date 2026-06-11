import Image from "next/image";
import Link from "next/link";

const navItems = [
  { label: "Home", href: "/" },
  { label: "For Founders", href: "/#founder-journey" },
  { label: "For Businesses", href: "/#business-support" },
  { label: "Funding", href: "/#startup-funding" },
  { label: "Professionals", href: "/professionals" },
  { label: "Resources", href: "/resources" },
  { label: "About", href: "/about" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex min-h-20 max-w-7xl items-center justify-between gap-4 px-5 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/fainanshal-logo.png"
            alt="Fainanshal logo"
            width={42}
            height={42}
            className="h-10 w-10 rounded-lg object-cover"
            priority
          />
          <span className="text-lg font-semibold tracking-tight text-slate-950">Fainanshal</span>
        </Link>

        <div className="hidden items-center gap-6 lg:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm font-medium text-slate-600 hover:text-[#2952FF]">
              {item.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <Link href="/contact" className="hidden text-sm font-semibold text-slate-700 hover:text-[#2952FF] sm:inline">
            Login
          </Link>
          <Link href="/professionals" className="rounded-lg bg-[#2952FF] px-4 py-2.5 text-sm font-semibold text-white">
            Find Professionals
          </Link>
        </div>
      </nav>
    </header>
  );
}
