import type { Metadata } from "next";
import Link from "next/link";
import { HeartHandshake, LifeBuoy, Stethoscope } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact | pawwcure",
  description:
    "Get help with a pawwcure account, consultation, payment, or veterinarian application.",
};

const contactPaths = [
  {
    description: "Sign in to create a support ticket for an account, payment, booking, or consultation problem.",
    href: "/support",
    icon: LifeBuoy,
    label: "Account and booking support",
    linkLabel: "Open support",
  },
  {
    description: "Review the application process and submit your professional information for verification.",
    href: "/apply-as-vet",
    icon: Stethoscope,
    label: "Veterinarian applications",
    linkLabel: "Apply as a vet",
  },
  {
    description: "If your pet needs a consultation, compare verified profiles, fees, specialties, and availability.",
    href: "/vets",
    icon: HeartHandshake,
    label: "Help finding a vet",
    linkLabel: "Browse vets",
  },
] as const;

export default function ContactPage() {
  return (
    <section className="px-6 pb-20 pt-32">
      <div className="mx-auto max-w-5xl">
        <div className="max-w-3xl" data-reveal>
          <div className="mb-5 inline-flex rounded-full bg-emerald-50 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-700">
            Contact
          </div>
          <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
            Start with the right kind of help.
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-slate-500">
            Choose the option that matches your question. Existing users can
            contact the moderator team through a support ticket after signing
            in.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3" data-reveal>
          {contactPaths.map((item) => {
            const Icon = item.icon;

            return (
              <div
                className="rounded-[2.5rem] border border-slate-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-emerald-100 hover:shadow-[0_18px_45px_rgba(16,35,26,0.08)]"
                key={item.label}
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="text-xl font-bold">{item.label}</h2>
                <p className="mt-3 text-sm leading-6 text-slate-500">
                  {item.description}
                </p>
                <Link className="mt-6 inline-flex text-sm font-bold text-emerald-700" href={item.href}>
                  {item.linkLabel}
                </Link>
              </div>
            );
          })}
        </div>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Link
            className="rounded-2xl bg-emerald-600 px-6 py-4 text-center text-sm font-bold text-white"
            href="/vets"
          >
            Find an Online Vet
          </Link>
          <Link
            className="rounded-2xl border border-slate-200 px-6 py-4 text-center text-sm font-bold text-slate-600"
            href="/articles"
          >
            Read Pet-Care Guides
          </Link>
        </div>
      </div>
    </section>
  );
}
