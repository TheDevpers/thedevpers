import {
  EyeIcon,
  HeartHandshakeIcon,
  KeyRoundIcon,
  MessageCircleIcon,
  PenToolIcon,
  RocketIcon,
  WrenchIcon,
} from "lucide-react";
export const PROCESS_STEPS = [
  {
    title: "Let's talk",
    photo: "x5-team", // real photo (Unsplash), assets/images/services/photos
    tag: "Discover",
    meta: "Free · 30 min call",
    when: "Day 1",
    icon: MessageCircleIcon,
    desc: "Tell us your goals. We listen, ask the right questions and suggest the best way forward.",
    you: "Share your idea",
    us: "Give honest advice",
    deliverables: [
      "A free, no-pressure call",
      "Honest advice on what you need",
      "A rough timeline and price",
    ],
  },
  {
    title: "Plan & design",
    photo: "05-ui-ux-design", // real photo (Unsplash), assets/images/services/photos
    tag: "Design",
    meta: "Nothing built until you approve",
    when: "Week 1–2",
    icon: PenToolIcon,
    desc: "We map out the work and design how everything will look. Nothing gets built until you're happy.",
    you: "Approve the design",
    us: "Plan every detail",
    deliverables: [
      "A clear plan of every page",
      "Designs you can click through",
      "A fixed quote before we build",
    ],
  },
  {
    title: "Build & test",
    photo: "01c", // real photo (Unsplash), assets/images/services/photos
    tag: "Build",
    meta: "Weekly demos",
    when: "Week 2+",
    icon: WrenchIcon,
    desc: "We build in small steps and show you real progress every week, so there are no surprises.",
    you: "Give feedback",
    us: "Build and test",
    deliverables: ["A progress demo every week", "Tested on phones and computers", "Your feedback built in"],
  },
  {
    title: "Launch & support",
    photo: "02b", // real photo (Unsplash), assets/images/services/photos
    tag: "Launch",
    meta: "Live & looked after",
    when: "Go live",
    icon: RocketIcon,
    desc: "We launch, watch everything closely and stay with you to keep it running smoothly.",
    you: "Grow your business",
    us: "Keep it running",
    deliverables: ["A smooth launch day", "A walkthrough for your team", "Ongoing care and updates"],
  },
];
export const PROCESS_PROMISES = [
  {
    icon: EyeIcon,
    title: "Weekly updates",
    desc: "See real progress every week.",
  },
  {
    icon: HeartHandshakeIcon,
    title: "One point of contact",
    desc: "Always know who to talk to.",
  },
  {
    icon: KeyRoundIcon,
    title: "You own everything",
    desc: "Your code, your designs, your data.",
  },
];
