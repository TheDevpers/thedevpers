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
    when: "Day 1",
    icon: MessageCircleIcon,
    desc: "Tell us your goals. We listen, ask the right questions and suggest the best way forward.",
    you: "Share your idea",
    us: "Give honest advice",
  },
  {
    title: "Plan & design",
    when: "Week 1–2",
    icon: PenToolIcon,
    desc: "We map out the work and design how everything will look. Nothing gets built until you're happy.",
    you: "Approve the design",
    us: "Plan every detail",
  },
  {
    title: "Build & test",
    when: "Week 2+",
    icon: WrenchIcon,
    desc: "We build in small steps and show you real progress every week, so there are no surprises.",
    you: "Give feedback",
    us: "Build and test",
  },
  {
    title: "Launch & support",
    when: "Go live",
    icon: RocketIcon,
    desc: "We launch, watch everything closely and stay with you to keep it running smoothly.",
    you: "Grow your business",
    us: "Keep it running",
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
