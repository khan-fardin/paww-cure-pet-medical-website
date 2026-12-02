import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  CalendarDays,
  Check,
  FileHeart,
  HeartPulse,
  LockKeyhole,
  MessageSquareText,
  PawPrint,
  Search,
  ShieldCheck,
  Star,
  Stethoscope,
  Video,
} from "lucide-react";
import { Newsreader } from "next/font/google";

import { dbConnect } from "@/lib/db/connect";
import { Article } from "@/lib/db/models/Article";
import { Review as ReviewModel } from "@/lib/db/models/Review";
import { VetProfile } from "@/lib/db/models/VetProfile";
import "@/lib/db/models/User";
import { ConsultationModeSelector } from "@/components/public/ConsultationModeSelector";
import { FaqAccordion } from "@/components/public/FaqAccordion";

const newsreader = Newsreader({ subsets: ["latin"], variable: "--font-newsreader" });

type PublishedReview = {
  avatar?: string;
  comment: string;
  name: string;
  rating: number;
  title: string;
};

const careServices = [
  {
    description: "Discuss your cat or dog's symptoms, behavior, diet, medication, or follow-up needs with a verified veterinarian online.",
    icon: Video,
    title: "Online consultation",
  },
  {
    description: "Keep consultation notes, prescriptions, reports, and past health information attached to the right pet profile.",
    icon: FileHeart,
    title: "Continuous health record",
  },
  {
    description: "Compare specialty, location, consultation fee, and real availability before choosing who to book.",
    icon: Search,
    title: "Thoughtful vet matching",
  },
] as const;

const steps = [
  [Search, "Find a suitable vet", "Compare verified profiles, areas of care, fees, and available times."],
  [CalendarDays, "Choose a time and pay", "Select your pet and an open slot. The consultation fee is shown before checkout."],
  [Stethoscope, "Consult and keep the record", "Join online, explain your concern, and keep the resulting record and prescription together."],
] as const;

const faqItems = [
  {
    question: "What can an online vet consultation help with?",
    answer: "Online consultations are useful for non-emergency guidance, follow-ups, nutrition questions, skin concerns, medication discussions, and deciding whether an in-person visit is needed.",
  },
  {
    question: "How do I book a consultation?",
    answer: "Open Find Vets, review a vet profile, select your pet and an available slot, then complete payment. Confirmed sessions appear in your consultation area.",
  },
  {
    question: "Where are prescriptions and records stored?",
    answer: "Your account keeps consultation details, prescriptions, uploaded documents, and pet records available after the session.",
  },
  {
    question: "How much does a consultation cost?",
    answer: "Each veterinarian sets a consultation fee. You can see the fee on the vet profile and review the booking details before payment.",
  },
  {
    question: "Is pawwcure for emergencies?",
    answer: "No. If your pet is struggling to breathe, unconscious, bleeding heavily, having repeated seizures, or facing another immediate emergency, contact a nearby emergency veterinary clinic directly.",
  },
] as const;

function InitialAvatar({ name }: { name: string }) {
  return (
    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#e3eee8] text-sm font-bold text-[#0d5d43]">
      {name.slice(0, 1).toUpperCase()}
    </span>
  );
}

export async function LandingPage() {
  await dbConnect();

  const [reviewRows, verifiedVetCount, publishedArticleCount] = await Promise.all([
    ReviewModel.find({ isVisible: true })
      .select("comment rating title userId")
      .populate("userId", "name avatar")
      .sort({ createdAt: -1 })
      .limit(6)
      .lean(),
    VetProfile.countDocuments({ isActive: true, isVerified: true }),
    Article.countDocuments({ status: "published" }),
  ]);

  const reviews: PublishedReview[] = reviewRows.map((review) => {
    const user = review.userId as unknown as { avatar?: string; name?: string };
    return {
      avatar: user.avatar,
      comment: review.comment,
      name: user.name ?? "Verified user",
      rating: review.rating,
      title: review.title,
    };
  });

  const proofItems = [
    verifiedVetCount > 0
      ? `${verifiedVetCount} verified vet${verifiedVetCount === 1 ? "" : "s"}`
      : "Verified vet profiles",
    "Secure consultation records",
    publishedArticleCount > 0
      ? `${publishedArticleCount} published care guide${publishedArticleCount === 1 ? "" : "s"}`
      : "Practical pet-care guidance",
  ];

  return (
    <div className={newsreader.variable}>
      <header className="relative w-full overflow-hidden bg-[#f5f7f3] px-4 pb-16 pt-24 sm:px-6 sm:pb-20 sm:pt-32 lg:min-h-[calc(100svh-1rem)] lg:pb-12">
        <div className="mx-auto grid min-w-0 max-w-7xl items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="relative z-10 min-w-0 max-w-2xl">
            <div className="mb-5 flex max-w-full items-start gap-2 rounded-2xl border border-[#cfe0d7] bg-white px-3 py-2 text-[11px] font-bold leading-5 text-[#0d5d43] shadow-sm min-[375px]:inline-flex min-[375px]:items-center min-[375px]:rounded-full sm:mb-6 sm:text-xs">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#dff2e8]">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              Online veterinary consultations for cats and dogs
            </div>
            <h1 className="max-w-3xl break-words font-[family-name:var(--font-newsreader)] text-[2.65rem] font-medium leading-[0.98] text-[#10231a] min-[375px]:text-5xl sm:text-6xl sm:leading-[0.94] lg:text-[5.5rem] lg:leading-[0.91]">
              Veterinary guidance, wherever your pet needs you.
            </h1>
            <p className="mt-7 max-w-xl text-base leading-7 text-[#53635a] sm:text-lg sm:leading-8">
              When travel is difficult or you need professional direction, connect with a verified vet online. Explain the concern, receive clinical guidance, and keep the consultation record with your pet&apos;s profile.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link className="inline-flex min-h-13 items-center justify-center rounded-2xl bg-[#0f8a5f] px-6 py-3 text-sm font-bold text-white shadow-[0_14px_30px_rgba(15,138,95,0.2)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#0b7550]" href="/vets">
                Find an online vet
              </Link>
              <Link className="inline-flex min-h-13 items-center justify-center rounded-2xl border border-[#cad7d0] bg-white px-6 py-3 text-sm font-bold text-[#183a2b] transition duration-300 hover:border-[#0f8a5f] hover:text-[#0f8a5f]" href="/register">
                Create an account
              </Link>
            </div>
            <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 border-t border-[#dbe4df] pt-6">
              {proofItems.map((item) => (
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#53635a]" key={item}>
                  <Check className="h-4 w-4 text-[#0f8a5f]" aria-hidden="true" />
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="relative min-w-0 lg:pl-8">
            <div className="relative min-h-[430px] w-full overflow-hidden rounded-[2rem] bg-[#dbe8e0] shadow-[0_35px_90px_rgba(25,54,41,0.18)] min-[375px]:aspect-[4/4.7] min-[375px]:min-h-0 sm:rounded-[3rem]">
              <Image alt="A veterinarian calmly examining a dog" className="object-cover" fill priority sizes="(min-width: 1024px) 52vw, 100vw" src="https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?auto=format&fit=crop&q=88&w=1400" />
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6">
                <div className="min-w-0 max-w-md rounded-[1.5rem] border border-white/50 bg-white/92 p-4 shadow-xl backdrop-blur-md sm:rounded-[1.75rem] sm:p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-bold uppercase text-[#0f8a5f]">One connected care journey</p>
                      <p className="mt-2 text-lg font-bold text-[#10231a] sm:text-xl">Ask clearly. Consult online. Keep the record.</p>
                    </div>
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#10231a] text-white"><HeartPulse className="h-5 w-5" aria-hidden="true" /></span>
                  </div>
                  <div className="mt-5"><ConsultationModeSelector /></div>
                </div>
              </div>
            </div>
            <div className="absolute -left-1 top-8 hidden w-48 rounded-[1.5rem] border border-[#d8e3dd] bg-white p-4 shadow-[0_18px_45px_rgba(25,54,41,0.14)] sm:block lg:left-0">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#e5f3ec] text-[#0f8a5f]"><LockKeyhole className="h-5 w-5" aria-hidden="true" /></span>
                <div><p className="text-xs font-bold text-[#10231a]">Private by design</p><p className="mt-0.5 text-xs text-[#718078]">Your records stay connected.</p></div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section className="bg-white px-4 py-20 sm:px-6 sm:py-28" id="care">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20" data-reveal>
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="text-xs font-bold uppercase text-[#0f8a5f]">What you can do</p>
            <h2 className="mt-4 max-w-lg font-[family-name:var(--font-newsreader)] text-4xl font-medium leading-[1.05] text-[#10231a] sm:text-5xl">Get useful veterinary direction without starting with a long journey.</h2>
            <p className="mt-6 max-w-md text-base leading-7 text-[#65736b]">pawwcure helps pet parents, including those far from a clinic, reach a vet and keep the next steps organized.</p>
            <Link className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#0f8a5f]" href="/about">How pawwcure works <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></Link>
          </div>
          <div className="divide-y divide-[#e4e9e6] border-y border-[#e4e9e6]">
            {careServices.map(({ description, icon: Icon, title }) => (
              <article className="group grid gap-5 py-8 sm:grid-cols-[64px_1fr] sm:py-10" key={title}>
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#eef4f0] text-[#0f8a5f] transition duration-300 group-hover:bg-[#0f8a5f] group-hover:text-white"><Icon className="h-6 w-6" aria-hidden="true" /></span>
                <div><h3 className="text-xl font-bold text-[#10231a] sm:text-2xl">{title}</h3><p className="mt-3 max-w-xl text-base leading-7 text-[#65736b]">{description}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#10231a] px-4 py-20 text-white sm:px-6 sm:py-28">
        <div className="mx-auto max-w-7xl" data-reveal>
          <div className="flex flex-col gap-6 border-b border-white/15 pb-10 md:flex-row md:items-end md:justify-between">
            <div><p className="text-xs font-bold uppercase text-[#7dd3ad]">How it works</p><h2 className="mt-4 max-w-2xl font-[family-name:var(--font-newsreader)] text-4xl font-medium leading-[1.04] sm:text-5xl">From a worrying symptom to a clearer next step.</h2></div>
            <p className="max-w-sm text-sm leading-6 text-white/60">Choose the vet and time yourself. Every booking stays connected to the pet you are seeking help for.</p>
          </div>
          <div className="grid divide-y divide-white/15 md:grid-cols-3 md:divide-x md:divide-y-0">
            {steps.map(([Icon, title, description]) => (
              <article className="py-9 md:px-8 md:py-12 first:md:pl-0" key={title}>
                <Icon className="h-7 w-7 text-[#7dd3ad]" aria-hidden="true" /><h3 className="mt-8 text-xl font-bold">{title}</h3><p className="mt-3 max-w-xs text-sm leading-6 text-white/60">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f5f7f3] px-4 py-20 sm:px-6 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-20" data-reveal>
          <div className="relative aspect-[4/3.6] overflow-hidden rounded-[2.25rem] sm:rounded-[3rem]"><Image alt="A cat resting comfortably at home" className="object-cover" fill sizes="(min-width: 1024px) 52vw, 100vw" src="https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&q=88&w=1200" /></div>
          <div>
            <p className="text-xs font-bold uppercase text-[#0f8a5f]">Why choose pawwcure</p>
            <h2 className="mt-4 font-[family-name:var(--font-newsreader)] text-4xl font-medium leading-[1.04] text-[#10231a] sm:text-5xl">Less travel for advice. Better context for the next conversation.</h2>
            <p className="mt-6 text-base leading-7 text-[#65736b]">Online access is especially useful when a clinic is far away, your pet is difficult to transport, or you need help deciding what to do next. Your records remain available for future care.</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[[FileHeart, "Health records"], [MessageSquareText, "Consultation chat"], [HeartPulse, "Prescriptions"], [PawPrint, "Pet profiles"]].map(([Icon, label]) => {
                const ItemIcon = Icon as typeof FileHeart;
                return <div className="flex items-center gap-3 rounded-2xl border border-[#dbe4df] bg-white p-4" key={label as string}><ItemIcon className="h-5 w-5 text-[#0f8a5f]" aria-hidden="true" /><span className="text-sm font-bold text-[#183a2b]">{label as string}</span></div>;
              })}
            </div>
          </div>
        </div>
      </section>

      {reviews.length > 0 ? (
        <section className="bg-white px-4 py-20 sm:px-6 sm:py-28" id="reviews">
          <div className="mx-auto max-w-7xl" data-reveal>
            <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div><p className="text-xs font-bold uppercase text-[#0f8a5f]">Verified experiences</p><h2 className="mt-4 font-[family-name:var(--font-newsreader)] text-4xl font-medium text-[#10231a] sm:text-5xl">What pet parents shared.</h2></div>
              <p className="max-w-sm text-sm leading-6 text-[#65736b]">These reviews come from completed consultations published on pawwcure.</p>
            </div>
            <div className="flex snap-x gap-4 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:grid lg:grid-cols-3 lg:overflow-visible">
              {reviews.map((review, index) => (
                <article className="min-w-[86vw] snap-center rounded-[2rem] border border-[#e1e7e3] bg-[#fafbf9] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#c9d8d0] hover:shadow-[0_18px_45px_rgba(16,35,26,0.08)] sm:min-w-90 lg:min-w-0" key={`${review.name}-${index}`}>
                  <div className="flex gap-1 text-[#0f8a5f]" aria-label={`${review.rating} out of 5 stars`}>{Array.from({ length: 5 }).map((_, starIndex) => <Star aria-hidden="true" className={`h-4 w-4 ${starIndex < review.rating ? "fill-current" : "text-[#ccd7d1]"}`} key={starIndex} />)}</div>
                  <h3 className="mt-6 text-lg font-bold text-[#10231a]">{review.title}</h3><p className="mt-3 line-clamp-5 text-sm leading-6 text-[#65736b]">&ldquo;{review.comment}&rdquo;</p>
                  <div className="mt-8 flex items-center gap-3 border-t border-[#e1e7e3] pt-5">{review.avatar ? <Image alt={review.name} className="h-11 w-11 rounded-full object-cover" height={44} src={review.avatar} width={44} /> : <InitialAvatar name={review.name} />}<div><p className="text-sm font-bold text-[#10231a]">{review.name}</p><p className="text-xs text-[#77847d]">Verified consultation</p></div></div>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="bg-white px-4 pb-20 sm:px-6 sm:pb-28">
        <div className="mx-auto grid max-w-7xl gap-10 border-t border-[#e1e7e3] pt-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20" data-reveal>
          <div><p className="text-xs font-bold uppercase text-[#0f8a5f]">Frequently asked questions</p><h2 className="mt-4 font-[family-name:var(--font-newsreader)] text-4xl font-medium leading-[1.05] text-[#10231a] sm:text-5xl">Know what to expect before you book.</h2><p className="mt-5 max-w-sm text-sm leading-6 text-[#65736b]">For help with an account, payment, or existing consultation, sign in and open Support.</p></div>
          <FaqAccordion items={faqItems} />
        </div>
      </section>

      <section className="px-4 pb-20 sm:px-6 sm:pb-28">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2.25rem] bg-[#0f8a5f] px-6 py-14 text-white sm:rounded-[3rem] sm:px-12 sm:py-18 lg:flex lg:items-center lg:justify-between lg:gap-12 lg:px-16" data-reveal>
          <div className="max-w-2xl"><p className="text-xs font-bold uppercase text-white/70">Talk to a vet online</p><h2 className="mt-4 font-[family-name:var(--font-newsreader)] text-4xl font-medium leading-[1.02] sm:text-5xl">Help your pet by getting the right question in front of the right professional.</h2><p className="mt-5 max-w-xl text-sm leading-6 text-white/75 sm:text-base">Browse verified profiles, compare fees and availability, and book when you are ready.</p></div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:mt-0 lg:flex-col"><Link className="inline-flex min-h-13 items-center justify-center rounded-2xl bg-white px-6 py-3 text-sm font-bold text-[#0d5d43] transition hover:bg-[#edf5f0]" href="/vets">Find an online vet</Link><Link className="inline-flex min-h-13 items-center justify-center rounded-2xl border border-white/35 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/10" href="/articles">Read pet-care guides</Link></div>
        </div>
      </section>
    </div>
  );
}
