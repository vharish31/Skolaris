export type ScholarshipRecord = {
  id: string;
  title: string;
  provider: string;
  description: string;
  amount: string;
  deadline: string;
  docCount: number;
  docs: string[];
  incomeLimit: string;
  reservation: "SC/ST" | "OBC" | "MINORITY" | "General";
  level: "School" | "Undergraduate" | "Postgraduate" | "PhD" | "Vocational";
  central: boolean;
  /** If set, only students from these states/UTs are eligible */
  applicableStates?: string[];
};

const templates: Omit<ScholarshipRecord, "id">[] = [
  {
    title: "NSP Post-Matric Scholarship for SC Students",
    provider: "by Ministry of Social Justice",
    description: "Support for SC students in approved post-matric courses across India.",
    amount: "₹ 12,000–₹ 36,000",
    deadline: "31 Oct 2025",
    docCount: 5,
    docs: ["Community Certificate", "Income Certificate", "Marksheet", "Bank Account", "Aadhaar"],
    incomeLimit: "Income limit: ₹2,50,000/yr",
    reservation: "SC/ST",
    level: "Undergraduate",
    central: true,
  },
  {
    title: "Central Sector Scheme of Scholarships for College",
    provider: "by Ministry of Education",
    description: "Merit-cum-means scholarship for undergraduate students in recognized institutions.",
    amount: "₹ 10,000–₹ 20,000",
    deadline: "15 Nov 2025",
    docCount: 4,
    docs: ["Income Certificate", "Marksheet", "Aadhaar", "Bank Passbook"],
    incomeLimit: "Income limit: ₹4,50,000/yr",
    reservation: "General",
    level: "Undergraduate",
    central: true,
  },
  {
    title: "Pre-Matric Scholarship for OBC Students",
    provider: "by Ministry of Social Justice",
    description: "Financial help for OBC students in Classes 9 and 10 to reduce dropout rates.",
    amount: "₹ 5,000–₹ 15,000",
    deadline: "15 Nov 2025",
    docCount: 4,
    docs: ["OBC Certificate", "Income Certificate", "School ID", "Aadhaar"],
    incomeLimit: "Income limit: ₹2,00,000/yr",
    reservation: "OBC",
    level: "School",
    central: true,
  },
  {
    title: "Merit Scholarship for Minority Students (UG)",
    provider: "by Ministry of Minority Affairs",
    description: "Scholarship for minority community students pursuing full-time UG courses.",
    amount: "₹ 20,000–₹ 50,000",
    deadline: "30 Sep 2025",
    docCount: 5,
    docs: ["Community Certificate", "Income Certificate", "Marksheet", "Fee Receipt", "Aadhaar"],
    incomeLimit: "Income limit: ₹6,00,000/yr",
    reservation: "MINORITY",
    level: "Undergraduate",
    central: true,
  },
  {
    title: "National Means-cum-Merit Scholarship",
    provider: "by Ministry of Education",
    description: "Award for meritorious students from economically weaker sections in Class 9.",
    amount: "₹ 12,000 / year",
    deadline: "31 Dec 2025",
    docCount: 3,
    docs: ["Income Certificate", "Marksheet", "Aadhaar"],
    incomeLimit: "Income limit: ₹3,50,000/yr",
    reservation: "General",
    level: "School",
    central: true,
  },
  {
    title: "PG Indira Gandhi Scholarship for Single Girl Child",
    provider: "by UGC",
    description: "Encourages postgraduate education among single girl children in non-professional courses.",
    amount: "₹ 36,200 / year",
    deadline: "20 Jan 2026",
    docCount: 4,
    docs: ["Birth Certificate", "PG Admission", "Declaration", "Aadhaar"],
    incomeLimit: "Income limit: Not specified",
    reservation: "General",
    level: "Postgraduate",
    central: true,
  },
  {
    title: "Prime Minister's Research Fellowship (PMRF)",
    provider: "by Ministry of Education",
    description: "Doctoral fellowship for outstanding researchers in select institutions.",
    amount: "₹ 70,000–₹ 80,000 / month",
    deadline: "10 Feb 2026",
    docCount: 6,
    docs: ["CV", "Research Proposal", "LoR", "Marksheet", "GATE/NET", "Aadhaar"],
    incomeLimit: "Income limit: Not applicable",
    reservation: "General",
    level: "PhD",
    central: true,
  },
  {
    title: "Karnataka Post-Matric Scholarship (State)",
    provider: "by Dept. of Social Welfare, Karnataka",
    description: "State-funded support for eligible students domiciled in Karnataka.",
    amount: "₹ 8,000–₹ 25,000",
    deadline: "30 Nov 2025",
    docCount: 4,
    docs: ["Domicile Certificate", "Income Certificate", "Community/Category Certificate", "Aadhaar"],
    incomeLimit: "Income limit: ₹2,50,000/yr",
    reservation: "SC/ST",
    level: "Undergraduate",
    central: false,
    applicableStates: ["Karnataka"],
  },
  {
    title: "AICTE Pragati Scholarship for Girls (Diploma)",
    provider: "by AICTE",
    description: "Tuition fee assistance for girl students in AICTE-approved diploma programs.",
    amount: "₹ 50,000 / year",
    deadline: "28 Feb 2026",
    docCount: 4,
    docs: ["Admission Letter", "Income Certificate", "Bank Account", "Aadhaar"],
    incomeLimit: "Income limit: ₹8,00,000/yr",
    reservation: "General",
    level: "Vocational",
    central: true,
  },
];

function buildScholarships(): ScholarshipRecord[] {
  const out: ScholarshipRecord[] = [];
  for (let i = 0; i < 20; i++) {
    const t = templates[i % templates.length];
    out.push({
      ...t,
      id: String(i + 1),
      title: i < templates.length ? t.title : `${t.title} (${i + 1})`,
    });
  }
  return out;
}

export const SCHOLARSHIPS: ScholarshipRecord[] = buildScholarships();
