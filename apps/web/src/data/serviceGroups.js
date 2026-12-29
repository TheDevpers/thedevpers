/**
 * The five services, named the same everywhere (Services page, contact form, footer, tiles).
 * `id` is the address of its part on the Services page: go("services", id).
 * Security: list only what the team is able and qualified to do.
 */
export const SERVICE_GROUPS = [
  {
    id: "branding",
    name: "Branding",
    title: "Give your business a clear identity.",
    text: [
      "A brand is how people recognise, understand and remember your business.",
      "Strategic and visual foundations give your business a consistent identity and a clear way to communicate.",
    ],
    list: [
      "Brand strategy and positioning",
      "Brand identity development",
      "Logo design and identity systems",
      "Typography and colour systems",
      "Brand guidelines",
      "Brand applications and supporting assets",
    ],
    ideal:
      "New businesses building their identity, and established businesses that need a more consistent or refined brand.",
    cta: "Discuss a branding project",
  },
  {
    id: "website-development",
    name: "Website Development",
    title: "Build a website with a purpose.",
    text: [
      "Your website should represent your business clearly and make it easy for people to understand what you offer and what to do next.",
      "Digital experiences are designed and developed around your business objectives, audience and requirements.",
    ],
    list: [
      "Business websites",
      "Ecommerce websites",
      "Custom web applications",
      "UI/UX design",
      "Website redesign",
      "Website integrations",
      "Website maintenance and support, where agreed",
    ],
    ideal: "Businesses that need a professional website, an online store or a more capable digital platform.",
    cta: "Discuss a website project",
  },
  {
    id: "software-development",
    name: "Software Development",
    title: "Technology built around the way your business works.",
    text: [
      "Not every business problem can be solved with an off-the-shelf tool. Custom digital solutions are planned and developed around specific workflows, requirements and objectives.",
    ],
    list: [
      "Custom software",
      "Business applications",
      "SaaS platforms",
      "CRM and workflow solutions",
      "API and system integrations",
    ],
    cta: "Discuss a software project",
  },
  {
    id: "digital-marketing",
    name: "Digital Marketing",
    title: "Make your digital presence work harder.",
    text: [
      "Being online is only the beginning. Your business needs to reach the right people and communicate a message that gives them a reason to engage.",
      "Considered marketing and ongoing improvement develop your digital presence over time.",
    ],
    list: [
      "Digital marketing strategy",
      "Search engine optimisation",
      "Content strategy",
      "Social media marketing",
      "Brand communication",
    ],
    cta: "Discuss a marketing project",
  },
  {
    id: "cybersecurity",
    name: "Cybersecurity",
    title: "Build with security in mind.",
    text: [
      "Digital systems need to be maintained and protected. Defined cybersecurity and technical security services help businesses identify and address relevant risks.",
    ],
    // the same things the Cybersecurity tile and the Q&A already promise
    list: [
      "Security check-up of websites and accounts",
      "Fixing the weak spots found",
      "Secure setup, SSL and safe forms",
      "Updates, backups and monitoring",
    ],
    cta: "Discuss a security requirement",
  },
];

/** The answers to "Project type" in the contact form. */
export const NOT_SURE = "Not sure yet";
export const PROJECT_TYPES = [...SERVICE_GROUPS.map((g) => g.name), NOT_SURE];
