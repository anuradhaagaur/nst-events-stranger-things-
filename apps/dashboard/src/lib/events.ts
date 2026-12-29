export type EventCategory =
  | "CODE & AI"
  | "CULTURAL"
  | "ESPORTS"
  | "SPORTS"
  | "DESIGN"
  | "ROBOTICS";

export type ParticipationMode = "TEAM" | "SOLO";

export interface LeaderboardEntry {
  rank: 1 | 2 | 3;
  name: string;
  squad: string;
  score: string;
  status: string;
}

export interface EventContact {
  name: string;
  role: string;
  phone: string;
  email: string;
}

export interface CampusEvent {
  slug: string;
  code: string;
  title: string;
  category: EventCategory;
  mode: ParticipationMode;
  tagline: string;
  shortDescription: string;
  overview: string[];
  prizePool: string;
  entryFee: string;
  deadline: string;
  format: string;
  duration: string;
  dateTime: string;
  month: string;
  venue: string;
  artworkKey:
    | "hackathon"
    | "cultural"
    | "esports"
    | "sports"
    | "design"
    | "robotics";
  imageAlt: string;
  isLive: boolean;
  rules: string[];
  judgingCriteria: { criterion: string; weight: string; detail: string }[];
  formatSpecs: { stage: string; detail: string }[];
  contacts: EventContact[];
  leaderboard: LeaderboardEntry[];
}

export const CAMPUS_EVENTS: CampusEvent[] = [
  {
    slug: "signal-zero-hackathon",
    code: "EVT // 01",
    title: "Signal Zero Hackathon",
    category: "CODE & AI",
    mode: "TEAM",
    tagline: "36-hour overnight build marathon solving campus and real-world engineering challenges.",
    shortDescription:
      "36 hours of systems engineering, AI agents, and live hardware demos inside the Pune innovation lab.",
    overview: [
      "Signal Zero is the flagship engineering sprint of the NST Events 2027 calendar. Student teams of 2 to 4 gather overnight in Block A labs to prototype working web platforms, autonomous AI workflows, and embedded tools before pitching live to industry engineers.",
      "Mentors circulate across three midnight checkpoints to unblock architecture, deployment, and pitch readiness. Every shortlisted squad deploys a live build and presents a sharp 4-minute stage demo with zero slide-only submissions.",
    ],
    prizePool: "₹1,20,000",
    entryFee: "FREE (NST ID) / ₹249 Guest",
    deadline: "12 FEB 2027 • 11:59 PM",
    format: "Teams of 2–4 • Offline",
    duration: "36 Hours",
    dateTime: "14–15 FEB 2027 • 09:00 AM",
    month: "FEBRUARY",
    venue: "Innovation Lab, Block A — Pune",
    artworkKey: "hackathon",
    imageAlt: "Late-night retro sci-fi hackathon laboratory bathed in neon-red CRT light",
    isLive: true,
    rules: [
      "Teams must consist of 2 to 4 currently enrolled undergraduate students.",
      "All primary application code and model integrations must be committed during the 36-hour build window.",
      "Pre-built UI boilerplate templates and open-source SDKs are allowed when declared at Check-in 01.",
      "Hardware kits are provided at the lab desk on a refundable student-ID deposit.",
      "Teams must submit their Git repository, live deployment URL, and 90-second fallback demo video before freeze.",
    ],
    judgingCriteria: [
      { criterion: "Technical Execution", weight: "35%", detail: "Working architecture, reliability, and live demo depth." },
      { criterion: "Problem Clarity & Impact", weight: "25%", detail: "Relevance to real users and measurable outcome." },
      { criterion: "Originality", weight: "20%", detail: "Creative framing, novel workflows, or clever engineering trade-offs." },
      { criterion: "Presentation & Polish", weight: "20%", detail: "UX responsiveness, storytelling, and Q&A sharpness." },
    ],
    formatSpecs: [
      { stage: "Checkpoint 01", detail: "Problem scoping, team verification, and repo kickoff (Hour 02)." },
      { stage: "Checkpoint 02", detail: "Midnight mentor review of core architecture and API flows (Hour 16)." },
      { stage: "Final Freeze", detail: "Code lock followed by top-10 stage finals and jury Q&A (Hour 34)." },
    ],
    contacts: [
      { name: "Rohan Deshmukh", role: "Lead Organizer", phone: "+91 98204 11209", email: "signalzero@nstevents.in" },
      { name: "Ananya Kulkarni", role: "Technical Jury Coord", phone: "+91 98204 11842", email: "tech@nstevents.in" },
    ],
    leaderboard: [
      { rank: 1, name: "Static Breakers", squad: "Block A • Year 3", score: "96.4 PTS", status: "CHAMPION" },
      { rank: 2, name: "Redline Protocol", squad: "Pune Dev Guild", score: "93.1 PTS", status: "RUNNER-UP" },
      { rank: 3, name: "CRT Collective", squad: "AI Club • Year 2", score: "89.8 PTS", status: "FINALIST" },
    ],
  },
  {
    slug: "afterhours-amplified",
    code: "EVT // 02",
    title: "Afterhours Amplified",
    category: "CULTURAL",
    mode: "TEAM",
    tagline: "Indie rock, synth-wave sets, and battle of the campus bands under crimson stage lights.",
    shortDescription:
      "Open-air amphitheater music showcase featuring original compositions, analog synths, and crowd encores.",
    overview: [
      "When lectures wrap up for the evening, the Pune amphitheater turns into a fog-drenched live venue. Afterhours Amplified celebrates student bands, solo vocalists, and electronic live-loop producers competing across three sonic categories.",
      "Soundcheck slots open at 4 PM with full FOH lighting, dual synth rigs, and live multi-track recording so performing acts walk away with broadcast-ready clips.",
    ],
    prizePool: "₹55,000",
    entryFee: "₹199 / Band",
    deadline: "20 MAR 2027 • 06:00 PM",
    format: "Bands of 2–6 • Live Stage",
    duration: "5 Hours",
    dateTime: "22 MAR 2027 • 06:30 PM",
    month: "MARCH",
    venue: "Open Amphitheater — Pune Campus",
    artworkKey: "cultural",
    imageAlt: "College amphitheater concert stage illuminated by crimson laser beams and haze",
    isLive: true,
    rules: [
      "Each band receives a strict 12-minute slot including line-check and teardown.",
      "Minimum one original track or radical rearrangement is required in the final round.",
      "Drummers must bring personal cymbals and drumsticks; standard 5-piece kit and amps are provided.",
      "No pre-recorded lead vocals or unapproved backing tracks during live judging.",
    ],
    judgingCriteria: [
      { criterion: "Musicality & Tightness", weight: "35%", detail: "Rhythm cohesion, vocal control, and dynamic balance." },
      { criterion: "Originality & Arrangement", weight: "25%", detail: "Distinctive sound identity and transition craft." },
      { criterion: "Stage Presence", weight: "25%", detail: "Crowd connection, lighting cues, and confidence." },
      { criterion: "Technical Discipline", weight: "15%", detail: "Soundcheck punctuality and stage management." },
    ],
    formatSpecs: [
      { stage: "Audition Reel", detail: "2-minute live rehearsal clip submitted before deadline." },
      { stage: "Semi-Finals", detail: "8-minute showcase set judged by alumni musicians." },
      { stage: "Night Finale", detail: "Top 5 bands perform full 12-minute headline sets under lights." },
    ],
    contacts: [
      { name: "Meera Nair", role: "Cultural Head", phone: "+91 97650 33014", email: "afterhours@nstevents.in" },
      { name: "Kabir Joshi", role: "Stage & Audio Lead", phone: "+91 97650 33920", email: "stage@nstevents.in" },
    ],
    leaderboard: [
      { rank: 1, name: "Velvet Frequency", squad: "Music Club • Pune", score: "94.5 PTS", status: "HEADLINER" },
      { rank: 2, name: "Analog Drift", squad: "Year 2 Collective", score: "91.2 PTS", status: "RUNNER-UP" },
      { rank: 3, name: "Midnight Signal", squad: "Indie Ensemble", score: "88.0 PTS", status: "FINALIST" },
    ],
  },
  {
    slug: "arc-9-esports-cup",
    code: "EVT // 03",
    title: "ARC-9 Esports Cup",
    category: "ESPORTS",
    mode: "TEAM",
    tagline: "LAN brackets for tactical shooters and retro arcade speed-runs on calibrated rigs.",
    shortDescription:
      "Double-elimination campus LAN showdown featuring tactical 5v5 finals and live shoutcasted booths.",
    overview: [
      "ARC-9 converts the Pune seminar hall into a low-lit LAN arena with matched 240Hz stations, isolated comms booths, and live spectator casting projected onto the main wall.",
      "Qualifiers run online over the weekend leading into campus finals where the top eight squads clash in a high-stakes double-elimination bracket with real-time HUD overlays.",
    ],
    prizePool: "₹75,000",
    entryFee: "₹350 / Squad",
    deadline: "15 APR 2027 • 10:00 PM",
    format: "5v5 Squads • Hybrid LAN",
    duration: "2 Days",
    dateTime: "18–19 APR 2027 • 11:00 AM",
    month: "APRIL",
    venue: "ARC-9 Seminar Arena — Block C",
    artworkKey: "esports",
    imageAlt: "Dark retro-futuristic esports arena hallway with neon-red and cyan stations",
    isLive: true,
    rules: [
      "Roster lock occurs 24 hours prior to Round 1; one registered substitute is permitted.",
      "Players must bring personal peripherals (mouse, headset, keyboard) for LAN finals.",
      "Zero tolerance for scripts, exploits, stream-sniping, or toxic comms under instant disqualification.",
      "Map veto follows standard AB-BA coin-toss protocol ten minutes before match start.",
    ],
    judgingCriteria: [
      { criterion: "Series Wins", weight: "50%", detail: "Official bracket advancement across BO1 groups and BO3 finals." },
      { criterion: "Round Differential", weight: "25%", detail: "Primary tiebreaker across Swiss and group standings." },
      { criterion: "Fair Play Compliance", weight: "15%", detail: "Punctuality, comms conduct, and anti-cheat verification." },
      { criterion: "Clutch Performance", weight: "10%", detail: "MVP bonus weighting for post-event spotlight awards." },
    ],
    formatSpecs: [
      { stage: "Online Swiss", detail: "32 teams play best-of-1 matches to determine top 8." },
      { stage: "LAN Playoffs", detail: "Double-elimination best-of-3 bracket inside Block C." },
      { stage: "Grand Final", detail: "Best-of-5 stage series with live crowd casting." },
    ],
    contacts: [
      { name: "Siddharth Rao", role: "Tournament Director", phone: "+91 99210 44712", email: "esports@nstevents.in" },
      { name: "Tara Menon", role: "Broadcast & Refs", phone: "+91 99210 44890", email: "arc9@nstevents.in" },
    ],
    leaderboard: [
      { rank: 1, name: "Sector Zero Five", squad: "Esports Varsity", score: "13–4 MAP 3", status: "CHAMPION" },
      { rank: 2, name: "Neon Phantom", squad: "Hostel 2 Squad", score: "11–13 MAP 3", status: "RUNNER-UP" },
      { rank: 3, name: "Packet Loss", squad: "Year 1 Wildcard", score: "2–1 LOWER", status: "3RD PLACE" },
    ],
  },
  {
    slug: "floodlight-streetball",
    code: "EVT // 04",
    title: "Floodlight Streetball",
    category: "SPORTS",
    mode: "TEAM",
    tagline: "Fast-paced 3x3 half-court basketball showdown under high-intensity night floodlights.",
    shortDescription:
      "Nighttime 3x3 elimination league on the dampened outdoor court with shot-clock pressure and DJ cues.",
    overview: [
      "Floodlight Streetball takes advantage of Pune evenings with crisp outdoor hoops, FIBA-style 12-second shot clocks, and a tight knockout bracket where momentum swings in seconds.",
      "Open to men's, women's, and mixed divisions, every court features referee timing tablets, hydration stations, and courtside seating for spectators.",
    ],
    prizePool: "₹40,000",
    entryFee: "₹200 / Team",
    deadline: "08 MAY 2027 • 05:00 PM",
    format: "3x3 + 1 Sub • Knockout",
    duration: "6 Hours",
    dateTime: "10 MAY 2027 • 07:00 PM",
    month: "MAY",
    venue: "Outdoor Court 01 — Pune Campus",
    artworkKey: "sports",
    imageAlt: "Foggy nighttime outdoor basketball court under dramatic crimson sky and floodlights",
    isLive: false,
    rules: [
      "Games run 10 minutes or first team to 21 points with 1-point and 2-point arc scoring.",
      "Strict 12-second shot clock enforced from ball check.",
      "Proper non-marking athletic footwear and student ID cards are mandatory at check-in.",
      "Unsportsmanlike technical fouls result in two free throws and possession turnover.",
    ],
    judgingCriteria: [
      { criterion: "Official Match Score", weight: "60%", detail: "FIBA 3x3 verified point tally per fixture." },
      { criterion: "Point Differential", weight: "25%", detail: "Used to seed knockout quarters after pool play." },
      { criterion: "Sportsmanship", weight: "15%", detail: "Foul discipline and referee compliance." },
    ],
    formatSpecs: [
      { stage: "Pool Fixtures", detail: "4 groups of 4 teams playing round-robin 10-minute games." },
      { stage: "Quarter & Semis", detail: "Single-elimination knockout under floodlights." },
      { stage: "Title Tip-Off", detail: "First to 21 points or 12-minute cap under spotlight court." },
    ],
    contacts: [
      { name: "Vikram Pawar", role: "Sports Secretary", phone: "+91 98501 77621", email: "sports@nstevents.in" },
    ],
    leaderboard: [
      { rank: 1, name: "Iron Rim", squad: "Athletics Core", score: "21–15", status: "CHAMPION" },
      { rank: 2, name: "Deccan Hoops", squad: "Year 3 Trio", score: "15–21", status: "RUNNER-UP" },
      { rank: 3, name: "Red Arc", squad: "Mixed Division", score: "19–17 OT", status: "3RD PLACE" },
    ],
  },
  {
    slug: "darkroom-design-sprint",
    code: "EVT // 05",
    title: "Darkroom Design Sprint",
    category: "DESIGN",
    mode: "SOLO",
    tagline: "High-craft UI, poster typography, and brand-system sprint judged live on big screens.",
    shortDescription:
      "Solo 6-hour visual craft challenge blending editorial typography, motion specs, and interactive systems.",
    overview: [
      "Darkroom Design Sprint strips away fluff and asks individual designers to take a single mystery brief from concept sketch to high-contrast typographic artifact in six uninterrupted hours.",
      "Participants receive a curated archive asset pack at kickoff and present their design rationale directly to practicing product designers and creative directors.",
    ],
    prizePool: "₹35,000",
    entryFee: "FREE (All-Access) / ₹149",
    deadline: "18 JUL 2027 • 11:59 PM",
    format: "Individual • Offline Lab",
    duration: "6 Hours",
    dateTime: "20 JUL 2027 • 10:00 AM",
    month: "JULY",
    venue: "Design Studio 204 — Block B",
    artworkKey: "design",
    imageAlt: "Overhead studio desk under crimson darkroom glow with prisms and grid mats",
    isLive: false,
    rules: [
      "All work must be created individually inside Figma, Framer, or vector tools during the session.",
      "External stock mockups are prohibited; only the issued archive pack and self-made shapes are allowed.",
      "Final handoff must include desktop/mobile frames, color contrast ratios, and a 3-slide rationale.",
    ],
    judgingCriteria: [
      { criterion: "Typographic Hierarchy", weight: "30%", detail: "Readability, rhythm, scale, and editorial tension." },
      { criterion: "System Coherence", weight: "25%", detail: "Spacing consistency, contrast compliance, and token clarity." },
      { criterion: "Concept Strength", weight: "25%", detail: "Distinctive angle answering the mystery prompt." },
      { criterion: "Craft & Finish", weight: "20%", detail: "Micro-alignment, edge sharpness, and presentation poise." },
    ],
    formatSpecs: [
      { stage: "Brief Drop", detail: "Sealed creative prompt revealed at 10:00 AM sharp." },
      { stage: "Studio Desk Critique", detail: "Mid-session 3-minute feedback loop with guest mentors." },
      { stage: "Gallery Walk", detail: "Live critique projected in Studio 204 with Q&A." },
    ],
    contacts: [
      { name: "Ishita Verma", role: "Design Guild Lead", phone: "+91 98230 62119", email: "design@nstevents.in" },
    ],
    leaderboard: [
      { rank: 1, name: "Devika Sawant", squad: "Design Guild", score: "95.0 PTS", status: "GOLD" },
      { rank: 2, name: "Arjun Mehta", squad: "Year 2 CS+Design", score: "92.3 PTS", status: "SILVER" },
      { rank: 3, name: "Nikhil Gore", squad: "Visual Lab", score: "88.7 PTS", status: "BRONZE" },
    ],
  },
  {
    slug: "rover-maze-trials",
    code: "EVT // 06",
    title: "Rover Maze Trials",
    category: "ROBOTICS",
    mode: "TEAM",
    tagline: "Autonomous bot navigation across a smoked-out obstacle grid under strict timing.",
    shortDescription:
      "Line-following, LiDAR obstacle avoidance, and precision robotic arm drops scored against the clock.",
    overview: [
      "Rover Maze Trials pushes campus robotics teams to build reliable hardware that survives real-world friction, low light, and unexpected dead-ends without manual remote takeover.",
      "Every squad gets two calibration passes on the Pune arena track before the timed blackout run, where optical sensors and PID tuning decide the podium.",
    ],
    prizePool: "₹85,000",
    entryFee: "₹299 / Team",
    deadline: "10 SEP 2027 • 09:00 PM",
    format: "Teams of 2–5 • Hardware Track",
    duration: "1 Day",
    dateTime: "12 SEP 2027 • 09:30 AM",
    month: "SEPTEMBER",
    venue: "Robotics Bay — Lower Ground, Pune",
    artworkKey: "robotics",
    imageAlt: "Autonomous matte-black rover robot with glowing neon-red optical sensor in lab mist",
    isLive: false,
    rules: [
      "Bots must fit inside a 30×30×30 cm starting cube and weigh under 4 kg.",
      "Fully autonomous control only once the starting gate drops; no wireless overrides.",
      "LiPo batteries must use flame-retardant charging sleeves during pit stops.",
      "Teams are allowed one pit-repair window of 10 minutes between heats.",
    ],
    judgingCriteria: [
      { criterion: "Completion Time", weight: "45%", detail: "Elapsed clock from gate drop to final beacon stop." },
      { criterion: "Navigation Accuracy", weight: "30%", detail: "Penalties deducted for wall strikes or checkpoint skips." },
      { criterion: "Engineering Design", weight: "15%", detail: "Chassis modularity, sensor fusion, and clean wiring." },
      { criterion: "Autonomy Reliability", weight: "10%", detail: "Zero-reset performance across both official runs." },
    ],
    formatSpecs: [
      { stage: "Tech Inspection", detail: "Dimension, battery safety, and autonomous kill-switch check." },
      { stage: "Time Trials", detail: "Daylight qualification grid across 3 checkpoints." },
      { stage: "Blackout Final", detail: "Smoked arena run with illuminated red beacon markers." },
    ],
    contacts: [
      { name: "Pranav Iyer", role: "Robotics Captain", phone: "+91 98901 55084", email: "robotics@nstevents.in" },
    ],
    leaderboard: [
      { rank: 1, name: "Optical Drive", squad: "Mechatronics Club", score: "01:14.22", status: "CHAMPION" },
      { rank: 2, name: "Servo Ghosts", squad: "Year 3 Lab", score: "01:21.08", status: "RUNNER-UP" },
      { rank: 3, name: "PID Runners", squad: "Year 2 Builders", score: "01:29.65", status: "3RD PLACE" },
    ],
  },
];

export const EVENT_CATEGORIES: ("ALL" | EventCategory)[] = [
  "ALL",
  "CODE & AI",
  "CULTURAL",
  "ESPORTS",
  "SPORTS",
  "DESIGN",
  "ROBOTICS",
];

export function getEventBySlug(slug: string): CampusEvent | undefined {
  return CAMPUS_EVENTS.find((event) => event.slug === slug);
}
