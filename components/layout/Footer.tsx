import Link from "next/link";
import { Mail, MapPin } from "lucide-react";

import { BrandLogo } from "@/components/layout/BrandLogo";

const footerColumns = [
  {
    title: "Care",
    links: [
      ["/vets", "Find a vet"],
      ["/articles", "Care guides"],
      ["/register", "Create an account"],
    ],
  },
  {
    title: "Company",
    links: [
      ["/about", "About pawwcure"],
      ["/apply-as-vet", "Join as a vet"],
      ["/contact", "Contact"],
    ],
  },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-[#dfe6e2] bg-[#10231a] px-4 pb-28 pt-16 text-white sm:px-6 lg:pb-10 lg:pt-20">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 border-b border-white/15 pb-14 lg:grid-cols-[1.3fr_0.7fr_0.7fr]">
          <div className="max-w-md">
            <BrandLogo className="[&_span:last-child]:text-white" />
            <p className="mt-6 text-base leading-7 text-white/60">
              A calmer way to find veterinary guidance, manage consultations,
              and keep each pet&apos;s care history connected.
            </p>
            <div className="mt-7 space-y-3 text-sm text-white/65">
              <p className="flex items-center gap-3"><MapPin className="h-4 w-4 shrink-0 text-[#7dd3ad]" aria-hidden="true" />Built for pet families in Bangladesh</p>
              <Link className="flex min-h-11 items-center gap-3 transition hover:text-white" href="/contact"><Mail className="h-4 w-4 shrink-0 text-[#7dd3ad]" aria-hidden="true" />Contact the pawwcure team</Link>
            </div>
          </div>

          {footerColumns.map((column) => (
            <div key={column.title}>
              <h2 className="text-xs font-bold uppercase text-[#7dd3ad]">{column.title}</h2>
              <ul className="mt-4 space-y-1">
                {column.links.map(([href, label]) => (
                  <li key={href}><Link className="inline-flex min-h-11 items-center text-sm font-semibold text-white/65 transition hover:text-white" href={href}>{label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-4 pt-7 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; 2026 pawwcure. All rights reserved.</p>
          <p>Online guidance does not replace emergency veterinary care.</p>
        </div>
      </div>
    </footer>
  );
}
