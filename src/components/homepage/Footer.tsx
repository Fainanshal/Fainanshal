import Link from "next/link";

const groups = [
  { title: "Platform", links: ["Who We Help", "How It Works", "Dashboard", "Countries"] },
  { title: "Services", links: ["Registration", "Accounting", "Tax", "Compliance"] },
  { title: "Company", links: ["About", "Contact", "Professionals", "Resources"] },
  { title: "Legal", links: ["Privacy", "Terms", "Disclaimers", "Security"] },
];

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white px-5 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.2fr_2fr]">
        <div>
          <Link href="/" className="text-xl font-semibold tracking-tight text-slate-950">
            Fainanshal
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-6 text-slate-600">
            Placeholder footer description for the business support platform.
          </p>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {groups.map((group) => (
            <div key={group.title}>
              <h3 className="text-sm font-semibold text-slate-950">{group.title}</h3>
              <div className="mt-4 grid gap-3">
                {group.links.map((link) => (
                  <Link key={link} href="/" className="text-sm text-slate-600 hover:text-[#2952FF]">
                    {link}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}
