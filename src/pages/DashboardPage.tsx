import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AppShell } from "../components/AppShell";
import { SCHOLARSHIPS } from "../data/scholarships";
import {
  computeEligibilityScore,
  filterScholarshipsForProfile,
  saveEligibilityResult,
} from "../lib/eligibility";
import { IconArrowRight } from "../components/SiteHeader";

type FormData = {
  name: string;
  education: string;
  category: string;
  income: string;
  state: string;
};

const initial: FormData = {
  name: "",
  education: "",
  category: "",
  income: "",
  state: "",
};

const educationOptions = [
  "School (Class 9–12)",
  "Undergraduate (BA / B.Sc / B.Tech / BCA etc.)",
  "Postgraduate (MA / M.Sc / MBA etc.)",
  "PhD / Research",
  "Vocational / Diploma / ITI",
];

const categoryOptions = ["General", "OBC", "SC", "ST", "EWS", "Minority", "PwD", "Other"];

const incomeOptions = [
  "Below ₹2.5 Lakh",
  "₹2.5 Lakh – ₹5 Lakh",
  "₹5 Lakh – ₹8 Lakh",
  "Above ₹8 Lakh",
];

const stateOptions = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
  "Delhi",
  "Other UT / State",
];

export function DashboardPage() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState<FormData>(initial);
  const [analysing, setAnalysing] = useState(false);

  const matchedScholarships = useMemo(() => {
    if (step < 6) return [];
    return filterScholarshipsForProfile(SCHOLARSHIPS, data);
  }, [step, data]);

  const score = useMemo(() => {
    if (step < 6) return null;
    return computeEligibilityScore(data, matchedScholarships.length, SCHOLARSHIPS.length);
  }, [step, data, matchedScholarships.length]);

  useEffect(() => {
    if (!analysing) return;
    const id = window.setTimeout(() => {
      setStep(6);
      setAnalysing(false);
    }, 1600);
    return () => window.clearTimeout(id);
  }, [analysing]);

  useEffect(() => {
    if (step !== 6) return;
    const matched = filterScholarshipsForProfile(SCHOLARSHIPS, data);
    const sc = computeEligibilityScore(data, matched.length, SCHOLARSHIPS.length);
    saveEligibilityResult(data, sc, matched);
  }, [step, data]);

  const canContinue = () => {
    switch (step) {
      case 1:
        return data.name.trim().length >= 2;
      case 2:
        return Boolean(data.education);
      case 3:
        return Boolean(data.category);
      case 4:
        return Boolean(data.income);
      case 5:
        return Boolean(data.state);
      default:
        return false;
    }
  };

  const stepLabel = (n: number) => {
    switch (n) {
      case 1:
        return "Your Name";
      case 2:
        return "Education Level";
      case 3:
        return "Category";
      case 4:
        return "Annual family income";
      case 5:
        return "Your State";
      default:
        return "";
    }
  };

  const question = (n: number) => {
    switch (n) {
      case 1:
        return "What's your name?";
      case 2:
        return "What is your current education level?";
      case 3:
        return "Which social category do you belong to?";
      case 4:
        return "What is your annual family income?";
      case 5:
        return "Which state are you from?";
      default:
        return "";
    }
  };

  const reset = () => {
    setStep(1);
    setData(initial);
    setAnalysing(false);
  };

  return (
    <AppShell>
      <div className="flex min-h-screen flex-col px-4 py-8 sm:px-8 lg:px-12">
        <div className="mx-auto w-full max-w-xl flex-1">
          <p className="text-center text-xs font-semibold tracking-wider text-sky-400">✨ AI Eligibility Check</p>
          <h1 className="mt-2 text-center text-2xl font-bold text-white sm:text-3xl">
            Check Your Scholarship Eligibility
          </h1>
          <p className="mt-2 text-center text-sm text-slate-400 sm:text-base">
            Answer 5 quick questions to get your personalized score
          </p>

          <div className="mt-8 rounded-2xl border border-sky-500/25 bg-[#0a0f1e] p-5 shadow-[0_0_40px_-12px_rgba(56,189,248,0.35)] sm:p-8">
            {step <= 5 && (
              <>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400 sm:text-sm">
                  <span className="font-medium text-slate-200">
                    Step {step} of 5
                    <span className="text-slate-500"> · {stepLabel(step)}</span>
                  </span>
                </div>
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-800">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-blue-500 to-violet-500 transition-all duration-300"
                    style={{ width: `${(step / 5) * 100}%` }}
                  />
                </div>

                <h2 className="mt-8 text-lg font-semibold text-white">{question(step)}</h2>

                {step === 1 && (
                  <label className="mt-4 block">
                    <span className="sr-only">Your name</span>
                    <input
                      type="text"
                      autoComplete="name"
                      placeholder="Enter your full name"
                      className="w-full rounded-xl border border-white/10 bg-[#030712] px-4 py-3 text-white outline-none ring-sky-500/30 placeholder:text-slate-600 focus:border-sky-500/50 focus:ring-4"
                      value={data.name}
                      onChange={(e) => setData({ ...data, name: e.target.value })}
                    />
                  </label>
                )}

                {step === 2 && (
                  <div className="mt-4 grid gap-2">
                    {educationOptions.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setData({ ...data, education: opt })}
                        className={`rounded-xl border px-4 py-3 text-left text-sm font-medium transition ${
                          data.education === opt
                            ? "border-sky-500 bg-sky-500/10 text-sky-100 shadow-[0_0_20px_-5px_rgba(56,189,248,0.5)]"
                            : "border-white/10 bg-[#030712] text-slate-200 hover:border-white/20"
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                )}

                {step === 3 && (
                  <div className="mt-4 grid gap-2">
                    {categoryOptions.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setData({ ...data, category: opt })}
                        className={`rounded-xl border px-4 py-3 text-left text-sm font-medium transition ${
                          data.category === opt
                            ? "border-sky-500 bg-sky-500/10 text-sky-100 shadow-[0_0_20px_-5px_rgba(56,189,248,0.5)]"
                            : "border-white/10 bg-[#030712] text-slate-200 hover:border-white/20"
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                )}

                {step === 4 && (
                  <div className="mt-4 grid gap-2">
                    {incomeOptions.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setData({ ...data, income: opt })}
                        className={`rounded-xl border px-4 py-3 text-left text-sm font-medium transition ${
                          data.income === opt
                            ? "border-sky-500 bg-sky-500/10 text-sky-100 shadow-[0_0_20px_-5px_rgba(56,189,248,0.5)]"
                            : "border-white/10 bg-[#030712] text-slate-200 hover:border-white/20"
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                )}

                {step === 5 && (
                  <label className="mt-4 block">
                    <span className="sr-only">State</span>
                    <select
                      className="w-full cursor-pointer rounded-xl border border-white/10 bg-[#030712] px-4 py-3 text-white outline-none ring-sky-500/30 focus:border-sky-500/50 focus:ring-4"
                      value={data.state}
                      onChange={(e) => setData({ ...data, state: e.target.value })}
                    >
                      <option value="">Select your state / UT</option>
                      {stateOptions.map((s) => (
                        <option key={s} value={s} className="bg-slate-900">
                          {s}
                        </option>
                      ))}
                    </select>
                  </label>
                )}

                <div className="mt-8 flex gap-3">
                  {step > 1 && (
                    <button
                      type="button"
                      onClick={() => setStep((s) => Math.max(1, s - 1))}
                      disabled={analysing}
                      className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-[#030712] px-4 py-3 text-sm font-semibold text-slate-200 transition hover:bg-white/5 disabled:opacity-40"
                    >
                      <span aria-hidden>←</span> Back
                    </button>
                  )}
                  <button
                    type="button"
                    disabled={!canContinue() || analysing}
                    onClick={() => {
                      if (step < 5) setStep((s) => s + 1);
                      else setAnalysing(true);
                    }}
                    className="flex flex-[2] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-violet-600 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 transition hover:from-blue-400 hover:to-violet-500 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {analysing ? (
                      "Analysing your profile..."
                    ) : step < 5 ? (
                      <>
                        Continue <IconArrowRight />
                      </>
                    ) : (
                      "Analyse my profile"
                    )}
                  </button>
                </div>

                <div className="mt-8 flex justify-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <span
                      key={i}
                      className={`h-1 w-8 rounded-full ${i <= step ? "bg-sky-500" : "bg-slate-800"}`}
                      aria-hidden
                    />
                  ))}
                </div>
              </>
            )}

            {step === 6 && score !== null && (
              <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-6 text-center">
                <p className="text-sm font-medium text-emerald-200">Your AI eligibility score</p>
                <p className="mt-2 text-5xl font-bold text-emerald-400">{score}</p>
                <p className="mt-2 text-sm text-emerald-200/80">
                  Based on your category, education level, income, state, and how many schemes in our library fit
                  those rules.
                </p>
                <p className="mt-3 text-sm font-medium text-emerald-100/90">
                  {matchedScholarships.length} of {SCHOLARSHIPS.length} scholarships may match your profile
                </p>
                <Link
                  to="/scholarships"
                  className="mt-5 inline-flex w-full items-center justify-center rounded-xl bg-gradient-to-r from-blue-500 to-violet-600 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-600/20 transition hover:from-blue-400 hover:to-violet-500"
                >
                  View matched scholarships
                </Link>
                <button
                  type="button"
                  onClick={reset}
                  className="mt-3 w-full rounded-xl border border-emerald-500/40 py-2.5 text-sm font-semibold text-emerald-100 hover:bg-emerald-500/10"
                >
                  Start over
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
