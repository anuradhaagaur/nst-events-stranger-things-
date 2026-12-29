export interface StatItem {
  value: number;
  suffix: string;
  label: string;
}

export const CAMPUS_STATS: StatItem[] = [
  { value: 365, suffix: "", label: "DAYS" },
  { value: 17, suffix: "+", label: "EVENTS" },
  { value: 4, suffix: "+", label: "CATEGORIES" },
  { value: 10, suffix: "+", label: "CLUBS" },
  { value: 500, suffix: "+", label: "STUDENTS" },
];

export interface FaqItem {
  number: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    number: "01",
    question: "Who can participate in NST Events 2027?",
    answer:
      "Every undergraduate student at Newton School of Technology Pune Campus can enter with a valid campus ID. Select flagship hackathons, esports brackets, and cultural showcases also open guest slots for invited partner colleges.",
  },
  {
    number: "02",
    question: "What does the All-Access Pass cover?",
    answer:
      "The All-Access Pass unlocks year-round entry to NST Events 2027 programming — including hackathons, live cultural nights, workshop labs, spectator seating, and priority access to limited-run campus merch drops without buying separate single-event tickets.",
  },
  {
    number: "03",
    question: "Are events held only once or throughout the year?",
    answer:
      "NST Events operates continuously across all 365 days of 2027 on the Pune campus. Rather than cramming everything into one weekend, clubs host staggered sprints, tournaments, cultural nights, and hands-on lab sessions every month.",
  },
  {
    number: "04",
    question: "Can I register solo if I do not have a team yet?",
    answer:
      "Yes. Solo competitions like Darkroom Design Sprint accept direct individual entries, and team events like Signal Zero Hackathon run a structured squad-matching thread 72 hours before kickoff so solo builders can join balanced teams.",
  },
  {
    number: "05",
    question: "How are prizes, certificates, and leaderboard standings issued?",
    answer:
      "Final podium standings are verified by faculty advisors and guest judges on event night, posted directly to each event detail page under Season Standings, and disbursed via official campus accounts within 14 working days alongside verified digital certificates.",
  },
  {
    number: "06",
    question: "Where do I check schedule updates, venue changes, or rules?",
    answer:
      "All live timings, block venues, and rule revisions are mirrored on the Schedule page and each event detail dossier. Registered students also receive SMS and campus-email dispatches prior to check-in.",
  },
];

export interface ScheduleEntry {
  id: string;
  date: string;
  day: string;
  month: string;
  title: string;
  category: string;
  venue: string;
  time: string;
  status: "OPEN" | "UPCOMING" | "WAITLIST";
  slug?: string;
}

export const SCHEDULE_ENTRIES: ScheduleEntry[] = [
  {
    id: "sch-01",
    date: "14–15 FEB",
    day: "SAT–SUN",
    month: "FEBRUARY",
    title: "Signal Zero Hackathon",
    category: "CODE & AI",
    venue: "Innovation Lab, Block A",
    time: "09:00 AM IST",
    status: "OPEN",
    slug: "signal-zero-hackathon",
  },
  {
    id: "sch-02",
    date: "28 FEB",
    day: "SAT",
    month: "FEBRUARY",
    title: "Open Systems Lightning Talks",
    category: "CODE & AI",
    venue: "Auditorium B",
    time: "05:00 PM IST",
    status: "OPEN",
  },
  {
    id: "sch-03",
    date: "22 MAR",
    day: "SUN",
    month: "MARCH",
    title: "Afterhours Amplified",
    category: "CULTURAL",
    venue: "Open Amphitheater",
    time: "06:30 PM IST",
    status: "OPEN",
    slug: "afterhours-amplified",
  },
  {
    id: "sch-04",
    date: "18–19 APR",
    day: "SAT–SUN",
    month: "APRIL",
    title: "ARC-9 Esports Cup",
    category: "ESPORTS",
    venue: "ARC-9 Seminar Arena",
    time: "11:00 AM IST",
    status: "OPEN",
    slug: "arc-9-esports-cup",
  },
  {
    id: "sch-05",
    date: "10 MAY",
    day: "SUN",
    month: "MAY",
    title: "Floodlight Streetball",
    category: "SPORTS",
    venue: "Outdoor Court 01",
    time: "07:00 PM IST",
    status: "UPCOMING",
    slug: "floodlight-streetball",
  },
  {
    id: "sch-06",
    date: "20 JUL",
    day: "MON",
    month: "JULY",
    title: "Darkroom Design Sprint",
    category: "DESIGN",
    venue: "Design Studio 204",
    time: "10:00 AM IST",
    status: "UPCOMING",
    slug: "darkroom-design-sprint",
  },
  {
    id: "sch-07",
    date: "12 SEP",
    day: "SAT",
    month: "SEPTEMBER",
    title: "Rover Maze Trials",
    category: "ROBOTICS",
    venue: "Robotics Bay, LG Floor",
    time: "09:30 AM IST",
    status: "UPCOMING",
    slug: "rover-maze-trials",
  },
  {
    id: "sch-08",
    date: "07 NOV",
    day: "SAT",
    month: "NOVEMBER",
    title: "Winter Archive Showcase & Closing Night",
    category: "CULTURAL",
    venue: "Main Lawn — Pune Campus",
    time: "06:00 PM IST",
    status: "UPCOMING",
  },
];

export interface MerchItem {
  id: string;
  code: string;
  name: string;
  edition: string;
  price: string;
  description: string;
  sizes: string[];
  tag: string;
}

export const MERCH_ITEMS: MerchItem[] = [
  {
    id: "merch-01",
    code: "DROP // 01",
    name: "NST Events Heavyweight Tee",
    edition: "260 GSM Obsidian Cotton",
    price: "₹699",
    description:
      "Oversized matte black tee with distressed crimson hollow wordmark on chest and 2027 Pune Campus archive coordinates on back.",
    sizes: ["S", "M", "L", "XL"],
    tag: "BESTSELLER",
  },
  {
    id: "merch-02",
    code: "DROP // 02",
    name: "Campus Archive Hoodie",
    edition: "420 GSM Brushed Fleece",
    price: "₹1,499",
    description:
      "Deep void fleece pullover featuring embroidered red spine bar, tonal kangaroo pocket, and woven mono sector tag.",
    sizes: ["M", "L", "XL"],
    tag: "LIMITED RUN",
  },
  {
    id: "merch-03",
    code: "DROP // 03",
    name: "All-Access Lanyard & Badge Kit",
    edition: "Reflective Crimson Print",
    price: "₹249",
    description:
      "Heavy woven lanyard with matte anodized clip, holographic PVC credential holder, and vinyl sticker pack.",
    sizes: ["ONE SIZE"],
    tag: "ACCESSORY",
  },
  {
    id: "merch-04",
    code: "DROP // 04",
    name: "Sector Pune Canvas Tote",
    edition: "16 oz Raw Natural Duck",
    price: "₹449",
    description:
      "Aged-paper toned utility tote stamped with crisp charcoal typography built to haul laptops between Block A and Block C.",
    sizes: ["ONE SIZE"],
    tag: "NEW DROP",
  },
];
