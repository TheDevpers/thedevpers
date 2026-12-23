/**
 * Team page: the three heads and the teams that grow from them.
 * Names, roles and numbers come from the company business cards.
 *
 * To add a real photo: put it in src/assets/images/team/ and set `photo` to its import,
 * e.g. import saugat from "../assets/images/team/saugat.jpg"; then photo: saugat.
 * Until then the initials are shown. Give each head a personal e-mail here if they have one.
 */
import saugat from "../assets/images/team/saugat.webp";
import bishal from "../assets/images/team/bishal.webp";
import kridish from "../assets/images/team/kridish.webp";

export const HEADS = [
  {
    id: "ceo",
    name: "Saugat Rasaily",
    initials: "SR",
    role: "CEO",
    title: "Chief Executive Officer",
    line: "Leads The Devpers and looks after every client relationship.",
    email: "thedevpersofficial@gmail.com",
    phone: "9818070497",
    photo: saugat,
    accent: "#9B0B38",
    teams: ["Client success", "Projects & delivery", "Partnerships"],
  },
  {
    id: "cmo",
    name: "Bishal Poudel Khatri",
    initials: "BK",
    role: "CMO",
    title: "Chief Marketing Officer",
    line: "Leads branding, content and everything that brings customers in.",
    email: "thedevpersofficial@gmail.com",
    phone: "9741669109",
    photo: bishal,
    accent: "#9B0B38",
    teams: ["Social media", "SEO & ads", "Content & video", "Branding & design"],
  },
  {
    id: "cto",
    name: "Kridish Basnet",
    initials: "KB",
    role: "CTO",
    title: "Chief Technology Officer",
    line: "Leads the build: websites, apps, security and the cloud behind them.",
    email: "thedevpersofficial@gmail.com",
    phone: "9768583690",
    photo: kridish,
    accent: "#9B0B38",
    teams: ["Web development", "Apps & software", "Cyber security", "Cloud & hosting"],
  },
];

/** Nepal numbers: dial and WhatsApp links. */
export const telLink = (n) => `tel:+977${n}`;
export const waLink = (n) => `https://wa.me/977${n}`;
export const prettyPhone = (n) => `+977 ${n}`;
