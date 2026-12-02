/**
 * Prohori — mock data for the Round 1 static frontend.
 *
 * EVERYTHING the app displays comes from this file. There is no backend,
 * no database, no API and no model. Verdicts, evidence and normalised token
 * pairs below are hand-written, PRE-COMPUTED examples — the app only looks
 * them up, it never computes them.
 *
 * All Bangla strings live here; components contain no hardcoded Bangla.
 */

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

export type Verdict = "scam" | "suspicious" | "safe";

/** fail = red flag, warn = caution, pass = check passed, rule = policy reference */
export type EvidenceStatus = "fail" | "warn" | "pass" | "rule";

export type EvidenceIcon =
  | "domain"
  | "typosquat"
  | "redirect"
  | "pin"
  | "otp"
  | "sender"
  | "community"
  | "policy"
  | "urgency"
  | "prize"
  | "fee"
  | "receipt";

export interface EvidenceItem {
  icon: EvidenceIcon;
  label: string;
  value: string;
  status: EvidenceStatus;
}

/** A pre-computed spelling-variant pair. Not generated at runtime. */
export interface NormalisedPair {
  before: string;
  after: string;
  /** Which normaliser rule maps before → after (shown as a chip). */
  rule?: string;
}

export interface MessageRecord {
  id: string;
  sender: string;
  text: string;
  timeAgo: string;
  verdict: Verdict;
  /** Risk score, 0–100. */
  severity: number;
  banglaExplanation: string;
  evidence: EvidenceItem[];
  normalisedPairs: NormalisedPair[];
  /** Unused by the mockup (kept for type compatibility). */
  keywords: string[];
  /** Suspicious link found in the message, if any (enables "Block link"). */
  link?: string;
  /** Community campaign this message belongs to, if any. */
  campaignId?: CampaignId;
}

export type CampaignId = "c1" | "c2" | "c3" | "c4" | "c5";
export type Trend = "up" | "down" | "flat";

export interface Campaign {
  id: CampaignId;
  name: string;
  tag: string;
  reports24h: number;
  trend: Trend;
  lastSeen: string;
}

export interface ScanStage {
  id: string;
  label: string;
  labelEn: string;
  durationMs: number;
}

export interface ScanPreset {
  id: string;
  label: string;
  text: string;
}

export interface VerdictMeta {
  bn: string;
  en: string;
  hint: string;
}

/* ------------------------------------------------------------------ */
/* Shared policy line (Bangladesh Bank / MFS rules)                    */
/* ------------------------------------------------------------------ */

const POLICY_NO_PIN_LINK: EvidenceItem = {
  icon: "policy",
  label: "নীতিমালা",
  value: "কোনো MFS প্রদানকারী লিংকে PIN চায় না",
  status: "rule",
};

const POLICY_NO_OTP: EvidenceItem = {
  icon: "policy",
  label: "নীতিমালা",
  value: "কোনো ব্যাংক বা MFS প্রদানকারী কখনও OTP চায় না",
  status: "rule",
};

/* ------------------------------------------------------------------ */
/* Messages                                                            */
/* ------------------------------------------------------------------ */

export const messages: MessageRecord[] = [
  {
    id: "m1",
    sender: "+880 1712-XXX678",
    text: "apnar bKash account ta bondo hoye jabe, 5000 taqa atke ache. ei link e giye PIN din bkash-verify.xyz",
    timeAgo: "২ মিনিট আগে",
    verdict: "scam",
    severity: 96,
    banglaExplanation:
      "এটি একটি প্রতারণা। bKash কখনও লিংকে PIN চায় না। এই লিংকটি মাত্র দুই দিন আগে তৈরি হয়েছে।",
    evidence: [
      { icon: "domain", label: "ডোমেইন বয়স", value: "bkash-verify.xyz — ২ দিন আগে নিবন্ধিত", status: "fail" },
      { icon: "typosquat", label: "নামের মিল", value: "bkash.com থেকে ৭ অক্ষর দূরে", status: "fail" },
      { icon: "redirect", label: "রিডাইরেক্ট চেইন", value: "৩টি ধাপ পেরিয়ে অন্য সার্ভারে যায়", status: "warn" },
      { icon: "pin", label: "পেজে PIN চাওয়া হয়", value: "হ্যাঁ", status: "fail" },
      { icon: "sender", label: "প্রেরক", value: "ব্যক্তিগত নম্বর, অফিসিয়াল শর্ট-কোড নয়", status: "fail" },
      { icon: "community", label: "কমিউনিটি রিপোর্ট", value: "গত ২৪ ঘণ্টায় ৩টি", status: "warn" },
      POLICY_NO_PIN_LINK,
    ],
    normalisedPairs: [
      { before: "apnar", after: "apnar" },
      { before: "bondo", after: "bondho", rule: "d ~ dh" },
      { before: "jabe", after: "jabe" },
      { before: "taqa", after: "taka", rule: "q → k" },
      { before: "atke", after: "atke" },
      { before: "din", after: "din" },
    ],
    keywords: ["bkash-verify", "pin din", "bondo hoye", "bondho hoye", "taqa", "link e giye"],
    link: "bkash-verify.xyz",
    campaignId: "c1",
  },
  {
    id: "m5",
    sender: "bKash",
    text: "Cash In Tk 2,000.00 from 01712XXXXXX successful. Fee Tk 0.00. Balance Tk 5,430.50. TrxID BK7X2M9QPL at 30/11/2026 18:42",
    timeAgo: "১৮ মিনিট আগে",
    verdict: "safe",
    severity: 4,
    banglaExplanation:
      "এটি নিরাপদ। এটি অফিসিয়াল প্রেরকের সাধারণ ক্যাশ-ইন বার্তা। এতে কোনো লিংক নেই, PIN-ও চাওয়া হয়নি।",
    evidence: [
      { icon: "sender", label: "প্রেরক", value: "অফিসিয়াল প্রেরক আইডি", status: "pass" },
      { icon: "domain", label: "লিংক", value: "কোনো লিংক নেই", status: "pass" },
      { icon: "pin", label: "PIN চাওয়া হয়েছে", value: "না", status: "pass" },
      { icon: "receipt", label: "লেনদেন আইডি", value: "TrxID-এর গঠন সঠিক", status: "pass" },
      { icon: "community", label: "কমিউনিটি রিপোর্ট", value: "কোনো রিপোর্ট নেই", status: "pass" },
    ],
    normalisedPairs: [
      { before: "Tk", after: "taka", rule: "abbrev." },
      { before: "Cash In", after: "cash in" },
    ],
    keywords: ["cash in", "trxid", "balance tk"],
  },
  {
    id: "m2",
    sender: "+880 1898-XXX412",
    text: "Apnar account e sandehojonok lenden dhora poreche. OTP ta bolun taratari",
    timeAgo: "১ ঘণ্টা আগে",
    verdict: "scam",
    severity: 92,
    banglaExplanation:
      "এটি একটি প্রতারণা। কোনো ব্যাংক বা MFS কখনও OTP চায় না। এই নম্বরে কাউকে কিছু বলবেন না।",
    evidence: [
      { icon: "otp", label: "OTP চাওয়া হয়েছে", value: "হ্যাঁ — \"OTP ta bolun\"", status: "fail" },
      { icon: "urgency", label: "তাড়াহুড়োর ভাষা", value: "\"taratari\" — জরুরি ভাব তৈরি করা হয়েছে", status: "warn" },
      { icon: "sender", label: "প্রেরক", value: "ব্যক্তিগত নম্বর, অফিসিয়াল শর্ট-কোড নয়", status: "fail" },
      { icon: "domain", label: "লিংক", value: "কোনো লিংক নেই", status: "pass" },
      { icon: "community", label: "কমিউনিটি রিপোর্ট", value: "গত ২৪ ঘণ্টায় ১১টি", status: "fail" },
      POLICY_NO_OTP,
    ],
    normalisedPairs: [
      { before: "Apnar", after: "apnar" },
      { before: "sandehojonok", after: "sondehojonok", rule: "a ~ o" },
      { before: "lenden", after: "lenden" },
      { before: "poreche", after: "poreche" },
      { before: "bolun", after: "bolun" },
      { before: "taratari", after: "taratari" },
    ],
    keywords: ["otp", "sandehojonok", "sondehojonok", "lenden", "bolun"],
    campaignId: "c2",
  },
  {
    id: "m7",
    sender: "+880 1612-XXX330",
    text: "Rocket account e 5,000 tk bonus pending. Claim korte ajkei rocket-bonus.top e login koren",
    timeAgo: "৩ ঘণ্টা আগে",
    verdict: "suspicious",
    severity: 71,
    banglaExplanation:
      "এটি সন্দেহজনক। Rocket-এর নামে অচেনা লিংক এসেছে। এই লিংকে লগইন করবেন না, PIN দেবেন না।",
    evidence: [
      { icon: "domain", label: "ডোমেইন বয়স", value: "rocket-bonus.top — ১৯ দিন আগে নিবন্ধিত", status: "warn" },
      { icon: "typosquat", label: "নামের মিল", value: "\"rocket\" শব্দ আছে, কিন্তু অফিসিয়াল ডোমেইন নয়", status: "warn" },
      { icon: "pin", label: "পেজে PIN চাওয়া হয়", value: "যাচাই করা যায়নি", status: "warn" },
      { icon: "sender", label: "প্রেরক", value: "ব্যক্তিগত নম্বর, অফিসিয়াল শর্ট-কোড নয়", status: "fail" },
      { icon: "community", label: "কমিউনিটি রিপোর্ট", value: "গত ২৪ ঘণ্টায় ৫টি", status: "warn" },
      POLICY_NO_PIN_LINK,
    ],
    normalisedPairs: [
      { before: "tk", after: "taka", rule: "abbrev." },
      { before: "korte", after: "korte" },
      { before: "ajkei", after: "ajkei" },
      { before: "koren", after: "korun", rule: "e ~ u" },
    ],
    keywords: ["rocket-bonus", "rocket", "bonus pending", "claim korte"],
    link: "rocket-bonus.top",
    campaignId: "c5",
  },
  {
    id: "m6",
    sender: "Nagad",
    text: "Nagad app e mobile recharge korle 10% cashback, offer cholbe 31 December porjonto. Details: *167#",
    timeAgo: "৫ ঘণ্টা আগে",
    verdict: "safe",
    severity: 8,
    banglaExplanation:
      "এটি নিরাপদ। এটি অফিসিয়াল প্রেরকের প্রচার বার্তা। এতে কোনো লিংক নেই, PIN-ও চাওয়া হয়নি।",
    evidence: [
      { icon: "sender", label: "প্রেরক", value: "অফিসিয়াল প্রেরক আইডি", status: "pass" },
      { icon: "domain", label: "লিংক", value: "কোনো লিংক নেই, শুধু অফিসিয়াল USSD কোড", status: "pass" },
      { icon: "pin", label: "PIN চাওয়া হয়েছে", value: "না", status: "pass" },
      { icon: "community", label: "কমিউনিটি রিপোর্ট", value: "কোনো রিপোর্ট নেই", status: "pass" },
    ],
    normalisedPairs: [
      { before: "korle", after: "korle" },
      { before: "cholbe", after: "cholbe" },
      { before: "porjonto", after: "porjonto" },
    ],
    keywords: ["cashback", "*167#", "recharge korle"],
  },
  {
    id: "m3",
    sender: "+880 1557-XXX219",
    text: "Congratulations! apni 25,000 taka lottery jitesen. Prize nite call korun 017XX-XXXXXX",
    timeAgo: "গতকাল",
    verdict: "scam",
    severity: 88,
    banglaExplanation:
      "এটি একটি প্রতারণা। আপনি কোনো লটারিতে অংশ নেননি, তাই পুরস্কারও নেই। ফোন করলে আপনার কাছে টাকা চাওয়া হবে।",
    evidence: [
      { icon: "prize", label: "পুরস্কারের দাবি", value: "অংশ না নিয়েও \"lottery\" জেতার কথা", status: "fail" },
      { icon: "sender", label: "প্রেরক", value: "ব্যক্তিগত নম্বর, অফিসিয়াল শর্ট-কোড নয়", status: "fail" },
      { icon: "urgency", label: "যোগাযোগের অনুরোধ", value: "অচেনা নম্বরে ফোন করতে বলা হয়েছে", status: "warn" },
      { icon: "domain", label: "লিংক", value: "কোনো লিংক নেই", status: "pass" },
      { icon: "community", label: "কমিউনিটি রিপোর্ট", value: "গত ২৪ ঘণ্টায় ৮টি", status: "fail" },
      { icon: "policy", label: "নীতিমালা", value: "পুরস্কার পেতে কখনও আগে টাকা দিতে হয় না", status: "rule" },
    ],
    normalisedPairs: [
      { before: "apni", after: "apni" },
      { before: "jitesen", after: "jitechen", rule: "s ~ ch" },
      { before: "nite", after: "nite" },
      { before: "korun", after: "korun" },
    ],
    keywords: ["lottery", "prize", "congratulations", "jitechen", "jitesen", "puroskar"],
    campaignId: "c3",
  },
  {
    id: "m4",
    sender: "+880 1934-XXX908",
    text: "Ghore boshe daily 1500 tk income. Registration fee 200 tk pathan",
    timeAgo: "গতকাল",
    verdict: "suspicious",
    severity: 74,
    banglaExplanation:
      "এটি সন্দেহজনক। আসল চাকরিতে আগে টাকা দিতে হয় না। রেজিস্ট্রেশন ফি পাঠাবেন না।",
    evidence: [
      { icon: "fee", label: "আগাম টাকা", value: "\"Registration fee 200 tk\" চাওয়া হয়েছে", status: "fail" },
      { icon: "prize", label: "অবাস্তব আয়", value: "দৈনিক ১৫০০ টাকা, কাজের কোনো বিবরণ নেই", status: "warn" },
      { icon: "sender", label: "প্রেরক", value: "ব্যক্তিগত নম্বর", status: "warn" },
      { icon: "pin", label: "PIN চাওয়া হয়েছে", value: "না", status: "pass" },
      { icon: "community", label: "কমিউনিটি রিপোর্ট", value: "গত ২৪ ঘণ্টায় ২টি", status: "warn" },
      { icon: "policy", label: "নীতিমালা", value: "বৈধ নিয়োগে মোবাইলে আবেদন ফি নেওয়া হয় না", status: "rule" },
    ],
    normalisedPairs: [
      { before: "Ghore", after: "ghore" },
      { before: "boshe", after: "bose", rule: "sh ~ s" },
      { before: "tk", after: "taka", rule: "abbrev." },
      { before: "pathan", after: "pathan" },
    ],
    keywords: ["registration fee", "ghore boshe", "ghore bose", "income", "job"],
    campaignId: "c4",
  },
];

/**
 * Shown on the Scan screen when the pasted text matches nothing above,
 * so ANY input still produces a plausible, cautious verdict.
 */
export const fallbackResult: MessageRecord = {
  id: "fallback",
  sender: "অজানা প্রেরক",
  text: "",
  timeAgo: "এইমাত্র",
  verdict: "suspicious",
  severity: 45,
  banglaExplanation:
    "এটি সন্দেহজনক হতে পারে। বার্তাটি আমাদের জানা কোনো প্রতারণার সাথে মেলেনি। তবুও কাউকে PIN বা OTP বলবেন না।",
  evidence: [
    { icon: "domain", label: "লিংক", value: "জানা কোনো ক্ষতিকর লিংক পাওয়া যায়নি", status: "pass" },
    { icon: "sender", label: "প্রেরক", value: "যাচাই করা যায়নি", status: "warn" },
    { icon: "pin", label: "PIN বা OTP চাওয়া", value: "শনাক্ত হয়নি", status: "pass" },
    { icon: "community", label: "কমিউনিটি রিপোর্ট", value: "মিলে যায় এমন রিপোর্ট নেই", status: "pass" },
    POLICY_NO_PIN_LINK,
  ],
  normalisedPairs: [],
  keywords: [],
};

/* ------------------------------------------------------------------ */
/* Scan screen                                                         */
/* ------------------------------------------------------------------ */

export const scanStages: ScanStage[] = [
  { id: "normalise", label: "বানান স্বাভাবিক করা হচ্ছে", labelEn: "Normalising", durationMs: 600 },
  { id: "classify", label: "শ্রেণিবিন্যাস করা হচ্ছে", labelEn: "Classifying", durationMs: 700 },
  { id: "verify", label: "লিংক ও প্রেরক যাচাই করা হচ্ছে", labelEn: "Verifying evidence", durationMs: 900 },
];

export const scanPresets: ScanPreset[] = [
  {
    id: "p1",
    label: "লিংকে PIN",
    text: "apnar bKash account ta bondo hoye jabe, 5000 taqa atke ache. ei link e giye PIN din bkash-verify.xyz",
  },
  {
    id: "p2",
    label: "OTP চাওয়া",
    text: "Apnar account e sandehojonok lenden dhora poreche. OTP ta bolun taratari",
  },
  {
    id: "p3",
    label: "লটারি পুরস্কার",
    text: "Congratulations! apni 25,000 taka lottery jitesen. Prize nite call korun 017XX-XXXXXX",
  },
];

/* ------------------------------------------------------------------ */
/* Community                                                           */
/* ------------------------------------------------------------------ */

export const campaigns: Campaign[] = [
  { id: "c1", name: "অ্যাকাউন্ট বন্ধের ভুয়া হুমকি", tag: "লিংকে PIN", reports24h: 52, trend: "up", lastSeen: "৪ মিনিট আগে" },
  { id: "c2", name: "OTP চেয়ে বার্তা ও কল", tag: "OTP চুরি", reports24h: 38, trend: "up", lastSeen: "১১ মিনিট আগে" },
  { id: "c3", name: "লটারি জেতার মিথ্যা খবর", tag: "পুরস্কার", reports24h: 27, trend: "flat", lastSeen: "৪০ মিনিট আগে" },
  { id: "c4", name: "ঘরে বসে আয়ের ভুয়া চাকরি", tag: "আগাম ফি", reports24h: 18, trend: "down", lastSeen: "২ ঘণ্টা আগে" },
  { id: "c5", name: "Rocket বোনাসের ভুয়া লিংক", tag: "ভুয়া লিংক", reports24h: 12, trend: "up", lastSeen: "২৫ মিনিট আগে" },
];

/* ------------------------------------------------------------------ */
/* Labels & UI copy                                                    */
/* ------------------------------------------------------------------ */

export const verdictMeta: Record<Verdict, VerdictMeta> = {
  scam: { bn: "প্রতারণা", en: "SCAM", hint: "এই বার্তায় সাড়া দেবেন না" },
  suspicious: { bn: "সন্দেহজনক", en: "SUSPICIOUS", hint: "সাবধানে এগোন, কিছু পাঠাবেন না" },
  safe: { bn: "নিরাপদ", en: "SAFE", hint: "কোনো ঝুঁকি পাওয়া যায়নি" },
};

export const trendLabels: Record<Trend, string> = {
  up: "বাড়ছে",
  down: "কমছে",
  flat: "স্থির",
};

export const banglaDigits: readonly string[] = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

/** Templates use `{n}` / `{link}` placeholders filled by lib/format.ts. */
export const ui = {
  appName: "Prohori",
  appNameBn: "প্রহরী",
  tagline: "আপনার মোবাইল টাকার পাহারাদার",

  tabs: {
    inbox: "ইনবক্স",
    scan: "স্ক্যান",
    community: "কমিউনিটি",
  },

  inbox: {
    greeting: "স্বাগতম",
    protectionOn: "সুরক্ষা চালু আছে",
    stat: "১২টি বার্তা পরীক্ষা করা হয়েছে · ৩টি প্রতারণা আটকানো হয়েছে",
    title: "সাম্প্রতিক বার্তা",
    seeAll: "সব দেখুন",
    bannerTitle: "PIN ও OTP শুধু আপনার",
    bannerBody: "কোনো MFS প্রদানকারী ফোনে, SMS-এ বা লিংকে PIN চায় না",
  },

  services: [
    { id: "scan", label: "বার্তা স্ক্যান", href: "/scan" },
    { id: "latest", label: "সাম্প্রতিক প্রতারণা", href: "/message/m1" },
    { id: "community", label: "কমিউনিটি", href: "/community" },
    { id: "how", label: "কীভাবে কাজ করে", href: "/how" },
    { id: "partner", label: "প্রতিষ্ঠান", href: "/partner" },
    { id: "tips", label: "নিরাপত্তা টিপস", href: null },
  ],

  tips: {
    title: "নিরাপত্তা টিপস",
    close: "বন্ধ করুন",
    items: [
      "PIN বা OTP কাউকে বলবেন না, এমনকি অফিসের লোক পরিচয় দিলেও।",
      "অচেনা লিংকে ক্লিক করে লগইন করবেন না। অফিসিয়াল অ্যাপ ব্যবহার করুন।",
      "\"অ্যাকাউন্ট বন্ধ হবে\" বা \"পুরস্কার জিতেছেন\" — এমন তাড়াহুড়োর বার্তায় সাবধান।",
      "সন্দেহ হলে প্রহরীতে বার্তাটি পেস্ট করে পরীক্ষা করুন।",
    ],
  },

  scan: {
    title: "বার্তা পরীক্ষা করুন",
    subtitle: "যে SMS নিয়ে সন্দেহ, সেটি এখানে পেস্ট করুন",
    placeholder: "এখানে বার্তাটি পেস্ট করুন…",
    presetsLabel: "উদাহরণ দিয়ে চেষ্টা করুন",
    check: "পরীক্ষা করুন",
    checking: "পরীক্ষা চলছে…",
    again: "আরেকটি বার্তা পরীক্ষা করুন",
    scannedLabel: "পরীক্ষিত বার্তা",
    clear: "মুছুন",
    emptyNudge: "আগে একটি বার্তা লিখুন বা উদাহরণ বেছে নিন",
  },

  verdict: {
    riskLabel: "ঝুঁকি",
    listen: "শুনুন",
    listening: "শোনানো হচ্ছে…",
    evidenceTitle: "প্রমাণ",
    evidenceSub: "প্রতিটি সিদ্ধান্তের পেছনের কারণ",
    howDecided: "এই সিদ্ধান্ত কীভাবে নেওয়া হলো?",
    normTitle: "বানান স্বাভাবিকীকরণ",
    normCaption: "একই শব্দের ভিন্ন বানান এক রূপে আনা হয়েছে",
    normEmpty: "এই বার্তায় জানা কোনো বানান-রূপ পাওয়া যায়নি",
    report: "রিপোর্ট করুন",
    reported: "রিপোর্ট হয়েছে",
    block: "লিংক ব্লক করুন",
    blocked: "ব্লক হয়েছে",
    noLink: "ব্লক করার মতো লিংক নেই",
    toastReported: "ধন্যবাদ! আপনার রিপোর্ট কমিউনিটিতে যুক্ত হয়েছে",
    toastBlocked: "{link} ব্লক করা হয়েছে",
    communityLive: "কমিউনিটিতে আজ {n}টি রিপোর্ট",
  },

  message: {
    back: "ইনবক্সে ফিরুন",
    original: "মূল বার্তা",
    notFound: "বার্তাটি পাওয়া যায়নি",
  },

  community: {
    title: "কমিউনিটি সতর্কতা",
    subtitle: "সারা দেশের প্রহরী ব্যবহারকারীদের রিপোর্ট",
    stat: "আজ ২৪ ঘণ্টায় {n}টি রিপোর্ট",
    statSub: "প্রতিটি রিপোর্ট অন্যদের ফোনে সতর্কতা পৌঁছে দেয়",
    yourReports: "আপনার রিপোর্ট: {n}টি",
    campaignsTitle: "সক্রিয় প্রতারণা",
    reports: "{n}টি রিপোর্ট",
    lastSeen: "শেষ দেখা",
  },
} as const;
