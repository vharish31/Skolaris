import { useMemo, useState } from "react";
import { AppShell } from "../components/AppShell";
import { SCHOLARSHIPS, type ScholarshipRecord } from "../data/scholarships";
import { clearEligibilityResult, filterScholarshipsForProfile, loadEligibilityResult } from "../lib/eligibility";

const categoryFilters = ["All Categories", "SC/ST", "OBC", "MINORITY", "General"] as const;
const levelFilters = ["All Levels", "School", "Undergraduate", "Postgraduate", "PhD", "Vocational"] as const;

function tagClass(res: ScholarshipRecord["reservation"]) {
  switch (res) {
    case "SC/ST":
      return "bg-orange-500/20 text-orange-200 ring-orange-500/30";
    case "OBC":
      return "bg-amber-500/20 text-amber-100 ring-amber-500/30";
    case "MINORITY":
      return "bg-violet-500/20 text-violet-100 ring-violet-500/30";
    default:
      return "bg-slate-500/20 text-slate-200 ring-slate-500/30";
  }
}

function levelMatches(filter: (typeof levelFilters)[number], level: ScholarshipRecord["level"]) {
  if (filter === "All Levels") return true;
  if (filter === "PhD") return level === "PhD";
  if (filter === "Vocational") return level === "Vocational";
  return filter === level;
}

export function ScholarshipsPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<(typeof categoryFilters)[number]>("All Categories");
  const [level, setLevel] = useState<(typeof levelFilters)[number]>("All Levels");
  const [profileFilterOn, setProfileFilterOn] = useState(() => Boolean(loadEligibilityResult()));

  const stored = useMemo(() => (profileFilterOn ? loadEligibilityResult() : null), [profileFilterOn]);

  const eligibilityPool = useMemo(() => {
    if (!profileFilterOn) return SCHOLARSHIPS;
    const stored = loadEligibilityResult();
    if (!stored?.profile) return SCHOLARSHIPS;
    return filterScholarshipsForProfile(SCHOLARSHIPS, stored.profile);
  }, [profileFilterOn]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return eligibilityPool.filter((s) => {
      if (category !== "All Categories" && s.reservation !== category) return false;
      if (!levelMatches(level, s.level)) return false;
      if (!q) return true;
      const blob = `${s.title} ${s.provider} ${s.description}`.toLowerCase();
      return blob.includes(q);
    });
  }, [query, category, level, eligibilityPool]);

  const clearProfileFilter = () => {
    clearEligibilityResult();
    setProfileFilterOn(false);
  };

  return (
    <AppShell>
      <div className="px-4 py-8 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white sm:text-3xl">Scholarship Library</h1>
            <p className="mt-2 text-sm text-slate-400 sm:text-base">20 verified schemes · Updated monthly</p>
          </div>
          <div className="inline-flex items-center gap-2 self-start rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-300">
            <span aria-hidden>✓</span> All links verified
          </div>
        </div>

        {profileFilterOn && stored?.profile && (
          <div className="mt-6 flex flex-col gap-3 rounded-xl border border-sky-500/30 bg-sky-500/10 px-4 py-4 text-sm text-sky-100 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-semibold text-white">Filtered by your eligibility</p>
              <p className="mt-1 text-sky-200/90">
                {stored.profile.state} · {stored.profile.category} · income band applied to scheme limits · education
                level must match each listing
                {typeof stored.score === "number" ? ` · Saved score: ${stored.score}` : ""}
              </p>
            </div>
            <button
              type="button"
              onClick={clearProfileFilter}
              className="shrink-0 rounded-lg border border-white/20 bg-white/5 px-3 py-2 text-xs font-semibold text-white transition hover:bg-white/10"
            >
              Clear profile filter
            </button>
          </div>
        )}

        <div className="mt-8 flex flex-col gap-3 lg:flex-row lg:items-stretch">
          <div className="relative flex-1">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" aria-hidden>
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
              </svg>
            </span>
            <input
              type="search"
              placeholder="Search scholarships..."
              className="w-full rounded-xl border border-white/10 bg-[#0a0f1e] py-2.5 pl-10 pr-4 text-sm text-white outline-none ring-sky-500/20 placeholder:text-slate-600 focus:border-sky-500/40 focus:ring-4"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <label className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#0a0f1e] px-3 py-2">
              <span className="text-slate-500" aria-hidden>
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c2.755 0 5.455.232 8.083.678.533.09.917.556.917 1.096v10.5a2.25 2.25 0 01-1.333 2.054c-.89.33-1.806.6-2.746.82M12 3c-2.755 0-5.455.232-8.083.678-.533.09-.917.556-.917 1.096v10.5a2.25 2.25 0 001.333 2.054c.89.33 1.806.6 2.746.82M12 3v18" />
                </svg>
              </span>
              <select
                className="min-w-[140px] flex-1 cursor-pointer bg-transparent text-sm text-white outline-none"
                value={category}
                onChange={(e) => setCategory(e.target.value as (typeof categoryFilters)[number])}
              >
                {categoryFilters.map((c) => (
                  <option key={c} value={c} className="bg-slate-900">
                    {c}
                  </option>
                ))}
              </select>
            </label>
            <label className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#0a0f1e] px-3 py-2">
              <span className="text-slate-500" aria-hidden>
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path d="M12 14l9-5-9-5-9 5 9 5z" />
                  <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                </svg>
              </span>
              <select
                className="min-w-[140px] flex-1 cursor-pointer bg-transparent text-sm text-white outline-none"
                value={level}
                onChange={(e) => setLevel(e.target.value as (typeof levelFilters)[number])}
              >
                {levelFilters.map((l) => (
                  <option key={l} value={l} className="bg-slate-900">
                    {l}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        <p className="mt-6 text-sm text-slate-500">
          {filtered.length} scholarship{filtered.length === 1 ? "" : "s"} found
        </p>

        <ul className="mt-6 flex flex-col gap-4">
          {filtered.map((s) => (
            <li
              key={s.id}
              className="rounded-2xl border border-white/10 bg-[#0a0f1e] p-5 shadow-sm sm:p-6"
            >
              <div className="flex flex-col gap-4 lg:flex-row lg:justify-between">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap gap-2">
                    <span className={`rounded-md px-2 py-0.5 text-xs font-semibold ring-1 ${tagClass(s.reservation)}`}>
                      {s.reservation}
                    </span>
                    <span className="rounded-md bg-slate-500/15 px-2 py-0.5 text-xs font-medium text-slate-300 ring-1 ring-white/10">
                      {s.level}
                    </span>
                    {s.central ? (
                      <span className="rounded-md bg-slate-500/15 px-2 py-0.5 text-xs font-medium text-slate-300 ring-1 ring-white/10">
                        Central
                      </span>
                    ) : (
                      <span className="rounded-md bg-amber-500/10 px-2 py-0.5 text-xs font-medium text-amber-200 ring-1 ring-amber-500/25">
                        State
                      </span>
                    )}
                    {s.applicableStates?.length ? (
                      <span className="rounded-md bg-sky-500/15 px-2 py-0.5 text-xs font-medium text-sky-200 ring-1 ring-sky-500/30">
                        {s.applicableStates.join(", ")} only
                      </span>
                    ) : null}
                    <span className="inline-flex items-center gap-1 rounded-md bg-emerald-500/15 px-2 py-0.5 text-xs font-semibold text-emerald-300 ring-1 ring-emerald-500/30">
                      <span aria-hidden>✓</span> Verified
                    </span>
                  </div>
                  <h2 className="mt-3 text-lg font-semibold text-white">{s.title}</h2>
                  <p className="text-sm text-slate-500">{s.provider}</p>
                  <p className="mt-2 text-sm text-slate-400">{s.description}</p>
                  <div className="mt-4 flex flex-wrap gap-4 text-sm">
                    <span className="font-semibold text-emerald-400">{s.amount}</span>
                    <span className="flex items-center gap-1.5 text-slate-400">
                      <span aria-hidden>📅</span> {s.deadline}
                    </span>
                    <span className="flex items-center gap-1.5 text-slate-400">
                      <span aria-hidden>📄</span> {s.docCount} documents needed
                    </span>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {s.docs.map((d) => (
                      <span key={d} className="rounded-md bg-white/5 px-2 py-1 text-xs text-slate-400 ring-1 ring-white/10">
                        {d}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex shrink-0 flex-col items-stretch justify-center gap-2 lg:w-44">
                  <a
                    href="https://scholarships.gov.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-violet-600 px-4 py-2.5 text-center text-sm font-semibold text-white shadow-lg shadow-violet-600/20 transition hover:from-blue-400 hover:to-violet-500"
                  >
                    Apply Now
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                    </svg>
                  </a>
                  <p className="text-center text-xs text-slate-500">{s.incomeLimit}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>

        {filtered.length === 0 && (
          <div className="mt-10 rounded-2xl border border-dashed border-white/15 bg-[#0a0f1e]/50 px-6 py-14 text-center">
            <p className="text-lg font-semibold text-white">No scholarships found</p>
            <p className="mt-2 text-slate-400">Try adjusting your filters</p>
          </div>
        )}
      </div>
    </AppShell>
  );
}
