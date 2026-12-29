import { EMAIL, PHONES_TEXT, whatsapp } from "./contact.js";
import { CLIENTS } from "./projects.js";
import { HEADS } from "./team.js";

/**
 * What Dev says about himself and about the company (used by data/dev.js). Always friendly and
 * positive, and always true: he only promises what the website promises.
 *
 * when: ways to ask. Every word of a line must be in the question, in any order; a|b means either.
 *       The first entry that fits answers, so narrow ones stand above broad ones.
 * text: the answer.   links / chips: buttons under it.
 * price: true  also answers when the question has a price word in it ("is it expensive?").
 * skill: true  steps aside when the question names a service ("are you good at SEO?").
 */
const page = (label, to, part) => ({ label, to, part });
const chat = { label: "WhatsApp us", href: whatsapp("") };
const US = "devpers|devper|company|agency|team|you|your|business|they|them";
const list = (a) => `${a.slice(0, -1).join(", ")} and ${a.at(-1)}`;

export const ABOUT_ME = ["Who made you?", "What do you do?", "Do you know everything?"];
export const ABOUT_US = ["Is The Devpers good?", "Can I trust The Devpers?", "How is the work culture?"];

export const TALK = [
  /* ---------- when someone is worried or unhappy ---------- */
  {
    when: [
      "scam|scammer|scammers|fraud|fake|cheat|cheater|cheaters|thug|thugs",
      `real|legit|genuine company|devpers|agency|business`,
    ],
    text: "The Devpers is real, and easy to check. The About page shows the three heads with their names and photos, the Work page shows the projects, and you can call before you decide anything.",
    links: [page("Meet the team", "about"), page("See our works", "works"), chat],
  },
  {
    when: ["complaint|complain|complaints|refund|unhappy|disappointed|problem|issue"],
    text: `The team wants to make it right. Tell the team what happened on ${PHONES_TEXT} or ${EMAIL} and a real person will help you.`,
    links: [chat, page("Contact page", "contact")],
  },
  {
    when: [`bad|worst|useless|terrible|poor|naramro ${US}`],
    text: "I'm sorry to hear that. Good work matters here, so please tell the team what went wrong and give them the chance to fix it.",
    links: [chat],
  },
  {
    when: ["stupid|dumb|idiot|useless|bad|boring"],
    text: "I'm still learning, thank you for your patience! Ask me in another way, or talk to the team: they are very good at this.",
    links: [chat],
  },

  {
    when: [
      "change|changes|dont|don|revision|revisions|dislike design|look|colour|color|website|logo|it|like",
    ],
    not: "price|much",
    price: true,
    text: "You see the design before it gets built, and you see progress every week, so your feedback goes in along the way. If you want something changed later, just ask: there is support after launch too.",
    links: [page("The process", "home", "how-we-work"), chat],
  },

  /* ---------- Dev himself ---------- */
  {
    when: [
      "who|kasle made|make|created|create|built|build|designed|developed|programmed|invented|banayo|banako you|dev|robot|timi|timilai|tapai",
      "who your creator|maker|father|boss|owner|developer|parents|dad|mom|mother",
      "how|where|when were|are you made|built|created|born",
    ],
    text: "The Devpers made me! The team drew me in code, from my antenna to my boots, and taught me about their work. I think they did a great job.",
    chips: ["Who is behind The Devpers?", "What do you do?", "What can you make for me?"],
  },
  {
    when: ["you|dev|this human|person|real|alive|ai|chatgpt|gpt|bot|machine|claude|gemini"],
    not: "talk|speak|call|need|want|company|team|devpers|build|make",
    text: "I'm a robot helper, not a person. My answers come from the team at The Devpers. When you want a real person, they are one tap away.",
    links: [chat],
  },
  {
    when: [
      "you|dev know|knows every|everything|everyinformation|all|information|info|much|anything",
      "know|have every|everything|everyinformation|all devpers|devper|company",
      "what you know",
    ],
    text: "I know everything that is on this website: our services, prices, timings, process, works and team. If you ask me something that isn't here, I send you straight to a person who knows.",
    chips: ["How much is a website?", "How long does it take?", ...ABOUT_US],
  },
  {
    when: ["what your name", "your name", "timro|tapaiko naam|nam", "why you|your called|name|named dev"],
    text: "My name is Dev, from The Devpers. Easy to remember, right?",
    chips: ABOUT_ME,
  },
  {
    when: ["how old you", "your age|birthday"],
    text: "I'm very young: I started here in December 2026. I learn fast!",
    chips: ABOUT_ME,
  },
  {
    when: [
      "how are you",
      "how you doing|today",
      "kasto|k|kosto cha|chha|chau|hal|khabar",
      "sanchai",
      "sanchai cha|chha",
    ],
    not: "company|devpers|work|culture|good|made",
    text: "I'm great, thank you for asking! I have a ball to play with and good people to work with. How can I help you today?",
    chips: ["What do you make?", "How much is a website?", "Talk to a person"],
  },
  {
    when: ["you|dev|team know|speak|talk|understand nepali|nepal|english|hindi|language|languages"],
    not: "devpers",
    text: "I answer in English and understand a little Nepali. The team speaks Nepali and English, so write to them the way you like.",
    links: [chat],
  },
  {
    when: ["joke|jokes|funny"],
    text: "Why did the website go to the doctor? It had too many bad links. Good news: those can be fixed.",
  },
  {
    when: ["love|like|marry|cute|cool|smart|awesome|amazing|beautiful|nice you|robot|dev"],
    not: "would|website|app|logo|want|make|build",
    text: "Thank you, that makes my antenna glow! The Devpers team will be happy to hear it too.",
  },
  {
    when: [
      "what you|dev do|doing|does",
      "what can you|dev",
      "what your job|work|purpose|role",
      "how can you help",
      "ke|k garchau|garchhau|garnuhuncha",
    ],
    not: "devpers|company|team|make|build|culture|price|sell|offer|provide|service|services",
    text: "I help visitors here. Ask me about our services, prices, timings, works or team, or tell me a page and I take you there. The Devpers team does the big work: websites, apps, branding, marketing and security.",
    chips: ["What do you make?", "How much is a website?", ...ABOUT_US.slice(0, 2)],
  },
  {
    when: [
      "who you work|worked with",
      "who|your|which|how|many|any|some clients|client|customers|customer|partners",
    ],
    text: `The Devpers has worked with ${list(CLIENTS)}. Your name would look good there too.`,
    links: [page("See our works", "works"), page("Client stories", "about")],
  },
  {
    when: [
      "who|whos are|is|s|this you|dev|this",
      "who you",
      "introduce yourself|you",
      "about yourself",
      "timi|tapai ko|ko-ho ho|hau|hunuhuncha",
    ],
    not: "devpers|company|founder|ceo|owner|clients",
    text: "I'm Dev, the robot of The Devpers. I welcome visitors, answer questions and push a very big ball around the Home page. Nice to meet you!",
    chips: [...ABOUT_ME, ABOUT_US[0]],
  },

  /* ---------- working with, and at, The Devpers ---------- */
  {
    when: [
      "culture|environment|atmosphere",
      "work|working at|in|like|inside devpers|company|there",
      "team|employees|staff happy|friendly|treated",
    ],
    not: "website|app|logo|price",
    text: "It's one team that works together. Three heads lead the teams for clients, marketing and technology, everyone knows who does what, and progress is shown every week. People here care about the work, learn from each other and help each other finish it well.",
    links: [page("Meet the team", "about")],
  },
  {
    when: [
      "job|jobs|hiring|vacancy|vacancies|career|careers|internship|intern|recruit|salary",
      "join you|team|devpers|company",
    ],
    text: `Talented people are always welcome. Send your work and a few lines about yourself to ${EMAIL} and the team will tell you what is open now.`,
    links: [page("Meet the team", "about"), chat],
  },
  {
    when: [
      "data|information|details|privacy|private|chat safe|secure|private|privacy|store|save|share|sell",
      "privacy",
    ],
    not: "website|app|service|store|shop",
    text: "Your details are safe. They are used only to answer you and do your project, and never sold. What you type to me stays in your browser.",
    links: [page("Privacy Policy", "privacy")],
  },
  {
    when: [
      "trust|trusted|trustable|trustworthy|trustful|bharosa|biswas|honest|legit|genuine",
      `safe money|paying|work|working|pay|${US}`,
      "why should|would believe",
    ],
    text: "Yes, you can trust The Devpers. You know the full price before work starts, there are no hidden fees, you see progress every week, and when the project is finished the website and the code are yours. You always have one person to talk to.",
    links: [page("See our works", "works"), page("Meet the team", "about")],
    chips: ["Who are your clients?", "Do I own my website?"],
  },
  {
    when: [
      "reliable|reliability|dependable|responsible|professional|serious|punctual|consistent",
      "deliver|finish|complete|submit on|in time",
      "finish|complete|deliver project|projects|work",
      "can depend|rely|count",
      "quality",
    ],
    text: "Yes. The timeline is agreed with you before work starts, you see real progress every week, and everything is tested on phones and computers before it goes live. After launch there is support to keep it running.",
    links: [page("The process", "home", "how-we-work")],
  },
  {
    when: [
      "experience|experienced",
      "how|since long|many|when|years devpers|company|you|business",
      "when start|started|founded|established devpers|company",
    ],
    not: "website|app|take|takes|logo|cost|finish|deliver|reply|clients|projects|build|make",
    text: "Our three heads each lead what they know best: clients, marketing and technology. The best proof is the work, so have a look at it, and ask the team anything about our story.",
    links: [page("See our works", "works"), chat],
  },
  {
    when: [
      "founder|founders|ceo|cto|cmo|boss|leader|leaders|head|heads|malik",
      "who owns|owner|runs|started|behind|founded|made|created devpers|devper|company|agency",
      "who team|devpers|company",
      ...HEADS.map((h) => h.name.split(" ")[0].toLowerCase()),
    ],
    text: `Three people lead The Devpers:\n${HEADS.map((h) => `${h.name}, ${h.title}`).join("\n")}\nBehind them are the teams for design, code, marketing and security.`,
    links: [page("Meet the team", "about")],
  },
  {
    when: ["review|reviews|testimonial|testimonials|feedback|rating|ratings"],
    text: "Our clients' stories are on the About page, and their video testimonials are on the way.",
    links: [page("Client stories", "about")],
  },
  {
    when: [
      "expensive|costly|mahango|negotiable|negotiate|afford|affordable|cheap|cheaper|sasto|worth|discount|budget-friendly",
      "hidden fees|fee|cost|costs|charges",
    ],
    price: true,
    text: "Our prices are fair, and there are no hidden fees. You can get a rough price on the Packages page. Tell the team your budget and they will suggest the best plan and give you the full price.",
    links: [page("Get a rough price", "packages"), chat],
  },
  {
    when: [
      "payment|installment|installments|advance|deposit",
      "how|can|when|do|i pay|paying|paid",
      "pay later|first|half|cash",
    ],
    price: true,
    text: "How and when you pay is written in your quote, so you know everything before work starts. Ask the team what suits you.",
    links: [chat],
  },
  {
    when: ["guarantee|guaranteed|warranty|promise"],
    text: "You get clear prices, weekly updates, one person to talk to, and that the finished work is yours. Your quote says exactly what is included.",
    links: [page("The process", "home", "how-we-work"), page("Terms & Conditions", "terms")],
  },
  {
    when: [
      "why you|devpers|company|choose|hire|pick",
      "different|better|special|unique|advantage|benefit|benefits",
      "should|would i|we choose|hire|pick|work you|devpers|company",
    ],
    skill: true,
    text: "Because you get one team for everything: website, app, branding, marketing and security. You see the price before work starts and progress every week, you talk to one person, and you own everything that gets made.",
    links: [page("The process", "home", "how-we-work"), page("Start a project", "contact")],
  },
  {
    when: ["small|new|startup|tiny business|company|shop|brand", "startup|startups"],
    skill: true,
    text: "Yes, any size is welcome. You can start small with only what you need now, and add more when your business grows.",
    links: [page("Get a rough price", "packages"), page("Start a project", "contact")],
  },
  {
    when: ["who work|works|build|make|handle|do|design my|our|project|website|app"],
    not: "devpers|you|clients",
    text: "A small team from The Devpers: people for design, code and testing, led by one of our three heads. You talk to one person the whole way, so you always know who to ask.",
    links: [page("Meet the team", "about")],
  },
  {
    when: ["do|can|make|design|need|want|create|provide branding|brand|logo|logos|identity"],
    not: "website|app",
    text: "Yes, branding is at the heart of it. The logo, colours, fonts and voice are designed together and stay the same on your website, social media and print.",
    links: [page("See our branding", "works"), page("Start a project", "contact")],
  },
  {
    when: [
      `good|great|best|nice|excellent|top|ramro|famous|popular|recommend|recommended|successful ${US}`,
      "good|best|ramro at|in|cha|chha",
    ],
    not: "support",
    skill: true,
    text: "Yes! The Devpers is one team for websites, apps, branding, marketing and security. They listen first, show progress every week, and care about the small details. Have a look at the work and see for yourself.",
    links: [page("See our works", "works"), page("Meet the team", "about")],
    chips: ["Why choose The Devpers?", "Can I trust The Devpers?"],
  },
  {
    when: ["where devpers|company|you|office|team|based|located", "location|located|office|kaha|kata"],
    text: "The Devpers is from Nepal and works with brands in Nepal and in other countries. Calls, designs and updates all happen online, so it works wherever you are.",
    links: [page("Contact page", "contact"), chat],
  },
  {
    when: ["international|abroad|foreign|outside|overseas|usa|uk|australia|india|countries|country"],
    text: "Yes, brands in Nepal and in other countries are welcome. Calls, designs and updates all happen online.",
    links: [page("Contact page", "contact"), chat],
  },
  {
    when: ["what|about|tell|explain|describe|does devpers|devper|company|agency|team"],
    skill: true,
    text: "The Devpers is a creative and digital company from Nepal. Brand and website, built as one: branding, website development, software development, digital marketing and cybersecurity.",
    links: [page("About", "about"), page("All services", "services")],
    chips: ABOUT_US,
  },
].map((t) => ({
  ...t,
  when: t.when.map((line) => line.split(" ").map((w) => w.split("|"))),
  not: t.not?.split("|") ?? [],
}));
