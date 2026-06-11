import Link from "next/link";

const groups = [
  {
    title: "Platform",
    links: [
      ["Who We Help", "/"],
      ["How It Works", "/"],
      ["Dashboard", "/"],
      ["Countries", "/global"],
    ],
  },
  {
    title: "Services",
    links: [
      ["Registration", "/services"],
      ["Accounting", "/services"],
      ["Tax", "/services"],
      ["Compliance", "/services"],
    ],
  },
  {
    title: "Company",
    links: [
      ["About", "/about"],
      ["Contact", "/contact"],
      ["Professionals", "/professionals"],
      ["Resources", "/resources"],
    ],
  },
  {
    title: "Legal",
    links: [
      ["Privacy", "/contact"],
      ["Terms", "/contact"],
      ["Disclaimers", "/contact"],
      ["Security", "/contact"],
    ],
  },
] as const;

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white px-5 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.2fr_2fr]">
        <div>
          <Link href="/" className="text-xl font-semibold tracking-tight text-slate-950">
            Fainanshal
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-6 text-slate-600">
            Finance, compliance, accounting, funding, and professional support
            for founders and growing businesses.
          </p>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {groups.map((group) => (
            <div key={group.title}>
              <h3 className="text-sm font-semibold text-slate-950">{group.title}</h3>
              <div className="mt-4 grid gap-3">
                {group.links.map(([label, href]) => (
                  <Link key={label} href={href} className="text-sm text-slate-600 hover:text-[#2952FF]">
                    {label}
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
