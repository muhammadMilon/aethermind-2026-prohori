/**
 * Prohori — copy and SAMPLE data for the "How it works" and "Partner
 * dashboard" screens of the Round 1 static mockup.
 *
 * Nothing here is computed. The pipeline steps describe what the team will
 * build during the 11–20 December build window; the dashboard numbers are
 * illustrative sample figures, labelled as such on screen. No real
 * institution is named or implied.
 */

/* ------------------------------------------------------------------ */
/* How it works                                                        */
/* ------------------------------------------------------------------ */

export type StepOwner = "ours" | "llm" | "community";

export interface PipelineStep {
  id: string;
  title: string;
  titleEn: string;
  owner: StepOwner;
  /** Short technical tags shown as chips (English, as judges read them). */
  tags: string[];
  body: string;
  /** Optional worked example shown in monospace. */
  example?: string;
}

export interface IntakeChannel {
  id: "share" | "paste" | "api";
  title: string;
  body: string;
}

export const ownerLabel: Record<StepOwner, { bn: string; en: string }> = {
  ours: { bn: "আমাদের কোড", en: "Our code · decides" },
  llm: { bn: "Claude API", en: "LLM · explains only" },
  community: { bn: "কমিউনিটি", en: "People · feedback loop" },
};

export const how = {
  title: "প্রহরী কীভাবে কাজ করে",
  subtitle: "সিদ্ধান্ত নেয় আমাদের সিস্টেম, LLM শুধু ব্যাখ্যা দেয়",

  intakeTitle: "বার্তা কীভাবে প্রহরীতে আসে",
  intake: [
    {
      id: "share",
      title: "SMS অ্যাপ থেকে Share",
      body: "বার্তা চেপে ধরে Share → প্রহরী। পুরো ইনবক্স পড়ার অনুমতি লাগে না।",
    },
    {
      id: "paste",
      title: "কপি করে পেস্ট",
      body: "যেকোনো বার্তা, WhatsApp বা Messenger থেকেও, স্ক্যান স্ক্রিনে পেস্ট করুন।",
    },
    {
      id: "api",
      title: "পার্টনার API",
      body: "MFS ও MFI নিজেদের অ্যাপ বা হেল্পলাইন থেকে সরাসরি একই চেক চালাতে পারে।",
    },
  ] satisfies IntakeChannel[],

  pipelineTitle: "একটি বার্তার যাত্রা",
  pipeline: [
    {
      id: "normalise",
      title: "বানান স্বাভাবিকীকরণ",
      titleEn: "Banglish normaliser",
      owner: "ours",
      tags: ["rule-based", "CPU", "no training"],
      body: "একই শব্দের নানা বানান এক রূপে আনা হয়: দ্বিগুণ স্বরবর্ণ বাদ, দুর্বল স্বর বাদ, sh~s, j~z, v~b-এর মতো জোড়া এক করা।",
      example: "bondo · bondho · bndho  →  bondho",
    },
    {
      id: "classify",
      title: "শ্রেণিবিন্যাস",
      titleEn: "Lightweight classifier",
      owner: "ours",
      tags: ["char n-gram", "linear model", "trains in seconds"],
      body: "স্বাভাবিক করা লেখার ওপর হালকা একটি মডেল প্রতারণার ধরন চেনে: PIN, OTP, লটারি, আগাম ফি।",
    },
    {
      id: "evidence",
      title: "প্রমাণ যাচাই",
      titleEn: "Deterministic evidence engine",
      owner: "ours",
      tags: ["domain age", "typosquat", "redirects", "sender", "BB rules"],
      body: "লিংকের বয়স, bkash.com থেকে নামের দূরত্ব, রিডাইরেক্ট, পেজে PIN চাওয়া, প্রেরকের ধরন ও বাংলাদেশ ব্যাংকের নিয়ম মিলিয়ে দেখা হয়।",
    },
    {
      id: "verdict",
      title: "সিদ্ধান্ত",
      titleEn: "Verdict = score over evidence",
      owner: "ours",
      tags: ["auditable", "no LLM"],
      body: "প্রতিটি প্রমাণের ওজন যোগ করে প্রতারণা, সন্দেহজনক বা নিরাপদ বলা হয়। এই ধাপ পর্যন্ত কোনো LLM নেই, তাই প্রতিটি সিদ্ধান্ত যাচাই করা যায়।",
    },
    {
      id: "explain",
      title: "বাংলায় ব্যাখ্যা",
      titleEn: "Explanation only",
      owner: "llm",
      tags: ["high severity only", "cached per campaign", "template fallback"],
      body: "তৈরি সিদ্ধান্ত ও প্রমাণ থেকে Claude একটি সহজ বাংলা বাক্য লেখে। সিদ্ধান্ত বদলানোর ক্ষমতা তার নেই। API বন্ধ থাকলে আগে লেখা টেমপ্লেট দেখানো হয়।",
    },
    {
      id: "community",
      title: "কমিউনিটি মেমরি",
      titleEn: "Reports → review queue",
      owner: "community",
      tags: ["Postgres", "human review", "new campaigns"],
      body: "ব্যবহারকারীর রিপোর্ট মানুষ যাচাই করে। একই ধরনের বার্তা বারবার এলে নতুন ক্যাম্পেইন হিসেবে চিহ্নিত হয় এবং সবার ফোনে সতর্কতা যায়।",
    },
  ] satisfies PipelineStep[],

  whyTitle: "কেন এটি শুধু AI wrapper নয়",
  why: [
    "LLM ছাড়াও পুরো সিদ্ধান্ত চলে। Claude শুধু ভাষা দেয়।",
    "প্রতিটি সিদ্ধান্তের পেছনে দেখা যায় এমন প্রমাণ থাকে, যা ব্যাংক অডিট করতে পারে।",
    "সব ধাপ CPU-তে চলে, তাই প্রতি স্ক্যানের খরচ প্রায় শূন্য।",
  ],

  partnerCta: "প্রতিষ্ঠানের জন্য ড্যাশবোর্ড দেখুন",
  note: "Round 1 মকআপ: এই ধাপগুলো ১১–২০ ডিসেম্বরের মধ্যে তৈরি হবে। এই পাতায় কোনো কোড চলে না।",
} as const;

/* ------------------------------------------------------------------ */
/* Partner (MFI / NGO) dashboard — SAMPLE data                         */
/* ------------------------------------------------------------------ */

export interface Kpi {
  id: string;
  label: string;
  value: string;
  sub?: string;
  sdg: string;
}

export interface UpazilaRow {
  name: string;
  district: string;
  protected: string;
  blocked: string;
}

export interface AuditRow {
  time: string;
  campaign: string;
  reason: string;
}

export const partner = {
  title: "প্রতিষ্ঠান ড্যাশবোর্ড",
  subtitle: "MFI ও NGO-র জন্য · গত ৩০ দিন",
  sampleBadge: "নমুনা তথ্য",
  org: "নমুনা MFI · সুনামগঞ্জ ও সিলেটের ৪টি উপজেলা",

  kpis: [
    { id: "protected", label: "সুরক্ষিত ঋণগ্রহীতা", value: "১২,৪৮০", sub: "৯১% নারী", sdg: "10.2" },
    { id: "blocked", label: "আটকানো প্রতারণা", value: "৩১২", sub: "প্রতি ১,০০০ জনে ২৫টি", sdg: "8.10" },
    { id: "loss", label: "আনুমানিক এড়ানো ক্ষতি", value: "৳ ২.৩৪ লাখ", sub: "নিচে হিসাব দেখুন", sdg: "8.10" },
    { id: "ttd", label: "নতুন ক্যাম্পেইন শনাক্ত", value: "৩.৫ ঘণ্টা", sub: "মধ্যমা সময়", sdg: "16.4" },
  ] satisfies Kpi[],

  lossFormulaTitle: "এড়ানো ক্ষতির হিসাব",
  lossFormula: "৩১২ আটকানো × ১০% সফল হওয়ার সম্ভাবনা × ৳৭,৫০০ গড় ক্ষতি ≈ ৳২.৩৪ লাখ",
  lossFormulaNote: "রক্ষণশীল অনুমান। পাইলটে আসল হার মাপা হবে।",

  upazilaTitle: "গ্রামীণ উপজেলায় সুরক্ষা",
  upazilaCols: { name: "উপজেলা", protected: "সুরক্ষিত", blocked: "আটকানো" },
  upazilas: [
    { name: "দিরাই", district: "সুনামগঞ্জ", protected: "৪,১২০", blocked: "১১৮" },
    { name: "শাল্লা", district: "সুনামগঞ্জ", protected: "৩,০৬০", blocked: "৮৭" },
    { name: "জগন্নাথপুর", district: "সুনামগঞ্জ", protected: "২,৯৪০", blocked: "৬৪" },
    { name: "বিশ্বনাথ", district: "সিলেট", protected: "২,৩৬০", blocked: "৪৩" },
  ] satisfies UpazilaRow[],

  fieldTitle: "মাঠকর্মীদের জন্য এই সপ্তাহের সতর্কতা",
  fieldBody: "\"অ্যাকাউন্ট বন্ধের ভুয়া হুমকি\" বাড়ছে। কিস্তি সংগ্রহের সময় সদস্যদের বলুন: bKash কখনও লিংকে PIN চায় না।",

  auditTitle: "অডিট ট্রেইল",
  auditSub: "প্রতিটি আটকানো বার্তার কারণ সংরক্ষিত থাকে",
  audit: [
    { time: "আজ ১০:১৪", campaign: "লিংকে PIN", reason: "ডোমেইন ২ দিনের · পেজে PIN চায়" },
    { time: "আজ ০৯:৫২", campaign: "OTP চুরি", reason: "OTP চাওয়া · ব্যক্তিগত নম্বর" },
    { time: "গতকাল ১৭:৩০", campaign: "আগাম ফি", reason: "রেজিস্ট্রেশন ফি চাওয়া" },
  ] satisfies AuditRow[],

  planTitle: "লাইসেন্স",
  planPrice: "৳২৫ / ঋণগ্রহীতা / বছর",
  planTotal: "১২,৪৮০ জন × ৳২৫ = ৳৩.১২ লাখ / বছর",
  planRoi: "৩০ দিনের এড়ানো ক্ষতি দিয়েই বার্ষিক লাইসেন্সের ৭৫% উঠে আসে",

  exportLabel: "রেগুলেটর রিপোর্ট (PDF)",
  exportToast: "মকআপ: রিপোর্ট তৈরি ১১ ডিসেম্বরের পর যুক্ত হবে",
  note: "সব সংখ্যা উদাহরণ মাত্র। কোনো প্রতিষ্ঠানের সাথে অংশীদারিত্ব নেই।",
} as const;
