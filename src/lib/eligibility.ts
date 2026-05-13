import type { ScholarshipRecord } from "../data/scholarships";

/** Same shape as the eligibility wizard */
export type EligibilityProfile = {
  name: string;
  education: string;
  category: string;
  income: string;
  state: string;
};

const STORAGE_KEY = "skolaris_eligibility_v1";

export type StoredEligibility = {
  profile: EligibilityProfile;
  score: number;
  matchedIds: string[];
  at: number;
};

export function saveEligibilityResult(profile: EligibilityProfile, score: number, matched: ScholarshipRecord[]) {
  const payload: StoredEligibility = {
    profile,
    score,
    matchedIds: matched.map((s) => s.id),
    at: Date.now(),
  };
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    /* ignore quota / private mode */
  }
}

export function loadEligibilityResult(): StoredEligibility | null {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StoredEligibility;
    if (!parsed?.profile || typeof parsed.score !== "number" || !Array.isArray(parsed.matchedIds)) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function clearEligibilityResult() {
  try {
    sessionStorage.removeItem(STORAGE_KEY);
  } catch {
    /* ignore */
  }
}

export function mapEducationToLevel(education: string): ScholarshipRecord["level"] | null {
  if (education.startsWith("School")) return "School";
  if (education.startsWith("Undergraduate")) return "Undergraduate";
  if (education.startsWith("Postgraduate")) return "Postgraduate";
  if (education.startsWith("PhD")) return "PhD";
  if (education.startsWith("Vocational")) return "Vocational";
  return null;
}

/** Upper bound of annual family income (₹) for eligibility checks against scheme caps */
export function incomeBandMaxRupees(income: string): number {
  if (income.startsWith("Below")) return 250_000;
  if (income.startsWith("₹2.5")) return 500_000;
  if (income.startsWith("₹5")) return 800_000;
  if (income.startsWith("Above")) return 15_000_000;
  return 15_000_000;
}

export function categoryMatchesScholarship(userCategory: string, scholarship: ScholarshipRecord): boolean {
  const res = scholarship.reservation;
  if (res === "General") return true;
  if (res === "SC/ST") return userCategory === "SC" || userCategory === "ST";
  if (res === "OBC") return userCategory === "OBC";
  if (res === "MINORITY") return userCategory === "Minority";
  return false;
}

/** Parse first ₹ amount in income limit line; null = no cap / not applicable */
export function parseScholarshipIncomeCap(incomeLimit: string): number | null {
  if (/not specified|not applicable/i.test(incomeLimit)) return null;
  const m = incomeLimit.match(/₹\s*([\d,]+)/);
  if (!m) return null;
  const digits = m[1].replace(/,/g, "");
  const n = Number(digits);
  return Number.isFinite(n) && n > 0 ? n : null;
}

export function incomeMatchesScholarship(profileIncome: string, scholarship: ScholarshipRecord): boolean {
  const cap = parseScholarshipIncomeCap(scholarship.incomeLimit);
  if (cap === null) return true;
  return incomeBandMaxRupees(profileIncome) <= cap;
}

export function stateMatchesScholarship(profileState: string, scholarship: ScholarshipRecord): boolean {
  const states = scholarship.applicableStates;
  if (!states?.length) return true;
  return states.includes(profileState);
}

export function scholarshipMatchesProfile(scholarship: ScholarshipRecord, profile: EligibilityProfile): boolean {
  const level = mapEducationToLevel(profile.education);
  if (!level || scholarship.level !== level) return false;
  if (!categoryMatchesScholarship(profile.category, scholarship)) return false;
  if (!incomeMatchesScholarship(profile.income, scholarship)) return false;
  if (!stateMatchesScholarship(profile.state, scholarship)) return false;
  return true;
}

export function filterScholarshipsForProfile(
  list: ScholarshipRecord[],
  profile: EligibilityProfile | null
): ScholarshipRecord[] {
  if (!profile?.education || !profile.category || !profile.income || !profile.state) return list;
  return list.filter((s) => scholarshipMatchesProfile(s, profile));
}

function categoryPoints(category: string): number {
  const map: Record<string, number> = {
    General: 10,
    OBC: 11,
    SC: 12,
    ST: 12,
    EWS: 10,
    Minority: 11,
    PwD: 12,
    Other: 8,
  };
  return map[category] ?? 8;
}

function educationPoints(education: string): number {
  const lvl = mapEducationToLevel(education);
  const map: Record<NonNullable<ReturnType<typeof mapEducationToLevel>>, number> = {
    School: 11,
    Undergraduate: 13,
    Postgraduate: 12,
    PhD: 11,
    Vocational: 10,
  };
  return lvl ? map[lvl] : 0;
}

function incomePoints(income: string): number {
  if (income.startsWith("Below")) return 14;
  if (income.startsWith("₹2.5")) return 11;
  if (income.startsWith("₹5")) return 8;
  if (income.startsWith("Above")) return 5;
  return 6;
}

function statePoints(state: string): number {
  let h = 0;
  for (let i = 0; i < state.length; i++) h = (h * 31 + state.charCodeAt(i)) >>> 0;
  return 6 + (h % 9);
}

/**
 * Score reflects how many schemes match the profile (coverage) plus weighted profile signals.
 */
export function computeEligibilityScore(profile: EligibilityProfile, matchedCount: number, total: number): number {
  const totalSafe = total > 0 ? total : 1;
  const coverage = (matchedCount / totalSafe) * 52;
  const profileMix =
    categoryPoints(profile.category) +
    educationPoints(profile.education) +
    incomePoints(profile.income) +
    statePoints(profile.state);
  const raw = coverage + profileMix * 0.42;
  return Math.max(5, Math.min(100, Math.round(raw)));
}
