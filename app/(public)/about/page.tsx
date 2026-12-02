import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  CalendarCheck,
  HeartPulse,
  MessageCircleHeart,
  ShieldCheck,
  Stethoscope,
  UsersRound,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About pawwcure | Online veterinary care",
  description:
    "Learn how pawwcure helps cat and dog parents reach verified veterinarians online and keep their pet health information organized.",
};

const values = [
  {
    icon: Stethoscope,
    title: "Professional guidance",
    text: "Pet parents can review verified vet profiles and choose a professional whose experience matches the concern.",
  },
  {
    icon: ShieldCheck,
    title: "Care with context",
    text: "Consultations, prescriptions, documents, and reminders stay connected to an individual pet profile.",
  },
  {
    icon: HeartPulse,
    title: "Accessible from a phone",
    text: "The core experience is designed for mobile use, including pet parents who live far from veterinary clinics.",
  },
] as const;

const workflow = [
  {
    icon: UsersRound,
    title: "Create the pet profile",
    text: "Add the cat or dog you need help with so each booking, document, and prescription has the right context.",
  },
  {
    icon: CalendarCheck,
    title: "Choose the vet and time",
    text: "Compare profiles, fees, and real availability. Review the booking before completing payment.",
  },
  {
    icon: MessageCircleHeart,
    title: "Keep the outcome",
    text: "Consultation history, prescriptions, records, reminders, support, and reviews remain available in the account.",
  },
] as const;

export default function AboutPage() {
  return (
    <section className="overflow-hidden px-4 pb-20 pt-28 sm:px-6 sm:pt-32">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-10 lg:grid-cols-[1.02fr_0.98fr]" data-reveal>
          <div>
            <div className="mb-5 inline-flex rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-700">
              About pawwcure
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-slate-950 md:text-6xl">
              Veterinary access should not depend entirely on distance.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-500">
              pawwcure helps cat and dog parents reach verified veterinarians
              online. It is designed for everyday questions, follow-ups, and
              situations where travel is difficult or the nearest clinic is far
              away.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                className="inline-flex justify-center rounded-2xl bg-emerald-600 px-6 py-4 text-sm font-bold text-white shadow-xl shadow-emerald-600/20 transition hover:bg-emerald-700"
                href="/vets"
              >
                Find an Online Vet
              </Link>
              <Link
                className="inline-flex justify-center rounded-2xl border border-slate-200 bg-white px-6 py-4 text-sm font-bold text-slate-700 transition hover:bg-slate-50"
                href="/apply-as-vet"
              >
                Join as a Veterinarian
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="relative overflow-hidden rounded-[3rem] bg-white p-3 shadow-2xl shadow-slate-200/70 ring-1 ring-slate-100">
              <Image
                alt="A calm pet healthcare moment with a dog and its caregiver"
                className="aspect-[4/5] w-full rounded-[2.5rem] object-cover"
                height={900}
                priority
                src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=1200&q=85"
                width={720}
              />
              <div className="absolute bottom-6 left-6 right-6 rounded-[2rem] border border-white/30 bg-white/90 p-5 shadow-xl backdrop-blur-xl">
                <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                  Our purpose
                </p>
                <p className="mt-2 text-sm font-bold text-slate-900">
                  Help pet parents reach professional guidance sooner and leave
                  every consultation with a clear, accessible record.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 max-w-3xl">
          <div className="mb-5 inline-flex rounded-full border border-slate-100 bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-500">
            Why pawwcure
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-slate-950 md:text-4xl">
            Built around the practical needs of pet parents.
          </h2>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3" data-reveal>
          {values.map((value) => {
            const Icon = value.icon;

            return (
              <div
                className="rounded-[2.5rem] border border-slate-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-emerald-100 hover:shadow-[0_18px_45px_rgba(16,35,26,0.08)]"
                key={value.title}
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="text-xl font-bold">{value.title}</h2>
                <p className="mt-3 text-sm leading-6 text-slate-500">
                  {value.text}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-16 grid gap-5 lg:grid-cols-3" data-reveal>
          {workflow.map((item) => {
            const Icon = item.icon;

            return (
              <div
                className="rounded-[2.5rem] bg-slate-950 p-7 text-white transition duration-300 hover:-translate-y-1 hover:bg-emerald-950"
                key={item.title}
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-emerald-300">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-bold">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-400">
                  {item.text}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-16 overflow-hidden rounded-[3rem] bg-emerald-950 p-8 text-white md:p-12" data-reveal>
          <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <h2 className="text-3xl font-bold">
                Need veterinary guidance for your cat or dog?
              </h2>
              <p className="mt-3 max-w-2xl text-emerald-100/70">
                Compare verified vet profiles and available times. If you are a
                veterinarian, you can also submit an application to join the
                platform.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                className="inline-flex justify-center rounded-2xl bg-white px-6 py-4 text-sm font-bold text-emerald-950"
                href="/vets"
              >
                Find an Online Vet
              </Link>
              <Link
                className="inline-flex justify-center rounded-2xl border border-white/20 px-6 py-4 text-sm font-bold text-white"
                href="/articles"
              >
                Read Care Guides
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
