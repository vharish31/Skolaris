import { Link } from "react-router-dom";
import { IconArrowRight, IconBolt, IconBook, SiteHeader } from "../components/SiteHeader";
import { SiteFooter } from "../components/SiteFooter";

const stats = [
  { value: "20+", label: "Verified Schemes" },
  { value: "₹8,000 Cr", label: "Unclaimed Aid" },
  { value: "8+", label: "Languages" },
  { value: "100%", label: "Free Forever" },
] as const;

const steps = [
  {
    n: "01",
    title: "Answer 5 Questions",
    body: "Name, education, category, income, state",
    icon: "📋",
  },
  {
    n: "02",
    title: "Get AI Score",
    body: "Personalized score from 0–100 instantly",
    icon: "🎯",
  },
  {
    n: "03",
    title: "View Matches",
    body: "Ranked list of eligible scholarships",
    icon: "🔍",
  },
  {
    n: "04",
    title: "Apply via Links",
    body: "Verified official portal links",
    icon: "✅",
  },
  {
    n: "05",
    title: "Track & Alerts",
    body: "WhatsApp/SMS deadline reminders",
    icon: "🔔",
  },
] as const;

const features = [
  {
    title: "NLP in 8+ Languages",
    body: "Supports Hindi, Tamil, Telugu, Bengali, Marathi and more with voice input",
  },
  {
    title: "Instant AI Scoring",
    body: "Get a personalized scholarship score in seconds based on your actual eligibility",
  },
  {
    title: "Fraud Protection",
    body: "Domain & SSL verification on every scholarship link. Only trusted, verified portals",
  },
  {
    title: "College Admin Tools",
    body: "Bulk CSV upload, analytics dashboard, and student tracking for administrators",
  },
  {
    title: "₹36K–₹1.7L per Student",
    body: "Average scholarship amount available for eligible students across all categories",
  },
  {
    title: "20+ Verified Schemes",
    body: "Central + state schemes, updated monthly with district-level granularity",
  },
] as const;

const impact = [
  { value: "₹8,000 Cr", label: "Unclaimed annually", sub: "Across central & state schemes" },
  { value: "₹36K–₹1.7L", label: "Aid per student", sub: "Based on category & level" },
  { value: "20+", label: "Active schemes", sub: "Updated every month" },
] as const;

export function HomePage() {
  return (
    <div className="min-h-screen bg-[#030712] text-slate-100">
      <div className="bg-grid pointer-events-none fixed inset-0 opacity-[0.35]" aria-hidden />
      <div
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_-10%,rgba(59,130,246,0.2),transparent),radial-gradient(ellipse_50%_40%_at_80%_20%,rgba(139,92,246,0.12),transparent)]"
        aria-hidden
      />

      <div className="relative">
        <SiteHeader />

        <main>
          <section className="relative overflow-hidden">
            <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-12 sm:px-6 sm:pt-20">
              <div className="flex justify-center">
                <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/40 bg-sky-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-sky-200">
                  <span aria-hidden>★</span>
                  AI-Powered Scholarship Platform for India
                </div>
              </div>

              <h1 className="mt-8 text-center text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                <span className="text-white">Find Scholarships </span>
                <span className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
                  Smarter with AI
                </span>
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-center text-lg text-slate-400 sm:text-xl">
                Personalized matching, scoring, and guidance for every student. Access ₹8,000 crore in
                unclaimed scholarships.
              </p>
              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Link
                  to="/dashboard"
                  className="inline-flex w-full min-w-[220px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-violet-600 px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-violet-600/30 transition hover:from-blue-400 hover:to-violet-500 sm:w-auto"
                >
                  <IconBolt />
                  Check Eligibility Free
                  <IconArrowRight />
                </Link>
                <Link
                  to="/scholarships"
                  className="inline-flex w-full min-w-[220px] items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-8 py-3.5 text-base font-semibold text-white backdrop-blur transition hover:bg-white/10 sm:w-auto"
                >
                  <IconBook />
                  Explore Scholarships
                </Link>
              </div>

              <div className="mx-auto mt-16 grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
                {stats.map((s) => (
                  <div
                    key={s.label}
                    className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-center backdrop-blur sm:p-5"
                  >
                    <p className="bg-gradient-to-r from-sky-300 to-indigo-300 bg-clip-text text-2xl font-bold text-transparent sm:text-3xl">
                      {s.value}
                    </p>
                    <p className="mt-1 text-xs text-slate-500 sm:text-sm">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section id="how-it-works" className="scroll-mt-24 border-t border-white/10 bg-[#020617]/60 py-20">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <h2 className="text-center text-3xl font-bold text-white sm:text-4xl">
                Get your scholarship in 5 simple steps
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-center text-slate-400">
                Our AI does the heavy lifting so you can focus on your studies
              </p>
              <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
                {steps.map((step) => (
                  <div
                    key={step.n}
                    className="relative rounded-2xl border border-white/10 bg-[#030712]/80 p-6 shadow-xl"
                  >
                    <span className="text-3xl" aria-hidden>
                      {step.icon}
                    </span>
                    <p className="mt-4 text-xs font-bold uppercase tracking-wider text-sky-400">{step.n}</p>
                    <h3 className="mt-1 text-lg font-semibold text-white">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">{step.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section id="features" className="scroll-mt-24 border-t border-white/10 py-20">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <h2 className="text-center text-3xl font-bold text-white sm:text-4xl">Built for every student</h2>
              <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {features.map((f) => (
                  <article
                    key={f.title}
                    className="rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900/80 to-[#030712] p-6"
                  >
                    <h3 className="text-lg font-semibold text-white">{f.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-400">{f.body}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="border-t border-white/10 bg-violet-950/20 py-20">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <h2 className="text-center text-3xl font-bold text-white sm:text-4xl">
                Impact for underserved communities
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-center text-slate-400">
                Focused on first-generation students, rural youth, and low-income families who need it most
              </p>
              <div className="mt-14 grid gap-6 md:grid-cols-3">
                {impact.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-violet-500/20 bg-[#030712]/80 p-8 text-center"
                  >
                    <p className="bg-gradient-to-r from-sky-300 to-violet-300 bg-clip-text text-3xl font-bold text-transparent sm:text-4xl">
                      {item.value}
                    </p>
                    <p className="mt-3 font-semibold text-white">{item.label}</p>
                    <p className="mt-2 text-sm text-slate-400">{item.sub}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="border-t border-white/10 py-20">
            <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
              <h2 className="text-3xl font-bold text-white sm:text-4xl">Start your scholarship journey today</h2>
              <p className="mt-4 text-lg text-slate-400">
                Free, multilingual, and designed for every Indian student
              </p>
              <div className="mt-10 flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:items-center">
                <Link
                  to="/dashboard"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-violet-600 px-8 py-3.5 font-semibold text-white shadow-lg shadow-violet-600/25 transition hover:from-blue-400 hover:to-violet-500"
                >
                  <IconBolt />
                  Check Eligibility Free
                  <IconArrowRight />
                </Link>
                <Link
                  to="/scholarships"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 px-8 py-3.5 font-semibold text-white hover:bg-white/5"
                >
                  <IconBook />
                  Explore Scholarships
                </Link>
              </div>
            </div>
          </section>
        </main>

        <SiteFooter />
      </div>
    </div>
  );
}
