import {
  ChartColumnIcon,
  CloudIcon,
  CodeXmlIcon,
  CompassIcon,
  CpuIcon,
  HeartHandshakeIcon,
  KeyRoundIcon,
  PenToolIcon,
  PlugIcon,
  RocketIcon,
  ShoppingBagIcon,
  SparklesIcon,
} from "lucide-react";
export const PROJECTS = [
  {
    name: "FinFlow",
    type: "Finance app",
    year: "2025",
    result: "Payments handled 3× faster",
    mock: "laptop",
    tint: "from-[#DDF0EF] to-[#5E8D97]",
  },
  {
    name: "Himal Mart",
    type: "Online store",
    year: "2025",
    result: "Phone sales more than doubled",
    mock: "phones",
    tint: "from-zinc-300 to-zinc-600",
  },
  {
    name: "MediCore",
    type: "Cloud move",
    year: "2024",
    result: "Hosting bill cut by 41%",
    mock: "code",
    tint: "from-[#A9D2D9] to-[#2B4A52]",
  },
  {
    name: "Atlas CRM",
    type: "Business dashboard",
    year: "2024",
    result: "12,000 people use it daily",
    mock: "tablet",
    tint: "from-zinc-200 to-zinc-500",
  },
  {
    name: "Trekline",
    type: "Booking website",
    year: "2024",
    result: "Bookings up 2.4×",
    mock: "phones",
    tint: "from-[#7FAEB8] to-[#1E3238]",
  },
  {
    name: "Pulseboard",
    type: "Team software",
    year: "2023",
    result: "Launched in 7 weeks",
    mock: "laptop",
    tint: "from-zinc-400 to-zinc-800",
  },
  {
    name: "Ledgerly",
    type: "Accounting SaaS",
    year: "2023",
    result: "Month-end close in 1 day",
    mock: "laptop",
    tint: "from-[#CFE7EA] to-[#3E6670]",
  },
  {
    name: "CareSync",
    type: "Patient portal",
    year: "2023",
    result: "99.98% time online",
    mock: "tablet",
    tint: "from-zinc-500 to-zinc-900",
  },
  {
    name: "Kestrel Ops",
    type: "DevOps platform",
    year: "2023",
    result: "Deploys from 2h to 6 min",
    mock: "code",
    tint: "from-zinc-600 to-zinc-900",
  },
  {
    name: "Northbeam",
    type: "Delivery tracker",
    year: "2022",
    result: "40k parcels tracked a day",
    mock: "phones",
    tint: "from-[#9EC5CF] to-[#2B4A52]",
  },
  {
    name: "Lumen Studio",
    type: "Brand website",
    year: "2022",
    result: "Enquiries up 3×",
    mock: "laptop",
    tint: "from-zinc-300 to-zinc-700",
  },
  {
    name: "Orbit Learn",
    type: "E-learning app",
    year: "2022",
    result: "25k students enrolled",
    mock: "phones",
    tint: "from-[#5E8D97] to-zinc-900",
  },
];
export const FEATURED_PROJECTS = PROJECTS.slice(0, 6);
export const RECENT_WORKS = [
  ["Trekline", "Website & Software Development", "Booking website"],
  ["Himal Mart", "Digital Marketing", "Social media & ads"],
  ["Kestrel Ops", "Cyber Security", "Testing package"],
  ["FinFlow", "Website & Software Development", "Finance app"],
  ["Lumen Studio", "Digital Marketing", "Brand campaign"],
  ["CareSync", "Cyber Security", "Maintenance package"],
  ["Orbit Learn", "Website & Software Development", "E-learning app"],
  ["Atlas CRM", "Cyber Security", "Monitoring package"],
];
export const RECENT_WORK_IMAGES = [null, null, null, null, null, null, null, null];
export const RING_SLOTS = 12;
export const PROJECT_ICONS = {
  FinFlow: ChartColumnIcon,
  "Himal Mart": ShoppingBagIcon,
  MediCore: CloudIcon,
  "Atlas CRM": CompassIcon,
  Trekline: RocketIcon,
  Pulseboard: SparklesIcon,
  Ledgerly: KeyRoundIcon,
  CareSync: HeartHandshakeIcon,
  "Kestrel Ops": CpuIcon,
  Northbeam: PlugIcon,
  "Lumen Studio": PenToolIcon,
  "Orbit Learn": CodeXmlIcon,
};
export const PROJECT_STORIES = {
  FinFlow:
    "A payments app for a growing finance team. We rebuilt the slow checkout, connected their bank partners and made every screen work one-handed on a phone.",
  "Himal Mart":
    "An online store for a Himalayan crafts brand. We made browsing feel like walking through the shop and turned the checkout into three simple taps.",
  MediCore:
    "A clinic network moving off ageing servers. We moved everything to the cloud over a weekend, with zero downtime and a much smaller monthly bill.",
  "Atlas CRM":
    "A sales dashboard that a whole company opens first thing every morning. Clean charts, quick search and reports that write themselves.",
  Trekline:
    "A booking site for trekking tours. Clear prices, real photos and a booking flow that works even on a weak mountain signal.",
  Pulseboard:
    "Team software for planning the week. We went from first sketch to launch in seven weeks, with real users testing every step.",
  Ledgerly:
    "Accounting software for small firms. Bank feeds, invoices and month-end in one calm place, so closing the books takes a single day.",
  CareSync:
    "A patient portal for booking visits, seeing results and messaging doctors. Built to be simple, private and always online.",
  "Kestrel Ops":
    "Internal tools that let a tech team ship updates safely. Releases that took two hours now take six minutes.",
  Northbeam:
    "A live delivery tracker for a courier company. Drivers, customers and the office all see the same map in real time.",
  "Lumen Studio":
    "A bold new website for a design studio. Big visuals, fast pages and an enquiry form that people actually finish.",
  "Orbit Learn":
    "An e-learning app with short lessons, progress streaks and offline videos, now used by thousands of students.",
};
