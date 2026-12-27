import { EMAIL, EMAIL_2, PHONES_TEXT } from "./contact.js";

/**
 * Privacy Policy and Terms & Conditions. Keep them true: change the text when the site changes
 * (another host, analytics, a new form service, online payment …), and then change UPDATED too.
 * A section is [heading, ...parts]; a part is a paragraph, or a list when it is an array.
 */
export const UPDATED = "28 December 2026";

const CONTACT = `Email ${EMAIL} or ${EMAIL_2}, or call or WhatsApp ${PHONES_TEXT}.`;

export const LEGAL = {
  privacy: {
    title: "Privacy Policy",
    intro:
      "What information we get when you use this website, why we need it, and what you can ask us to do.",
    sections: [
      [
        "Who we are",
        "The Devpers is a web and digital agency in Nepal. In this policy, “we” and “us” mean The Devpers, and “you” means anyone who visits this website or contacts us.",
      ],
      [
        "What you give us",
        "We only get your details when you send them to us. The contact form asks for:",
        [
          "Your name, mobile number and email address",
          "Your company and location, if you choose to add them",
          "The services you are interested in, and your message",
          "Your price estimate, if you send one from the Packages page",
        ],
        "If you call, email or message us on WhatsApp or Instagram, we also get what you share there.",
        "Please do not send passwords, card numbers or other secret information through the form.",
      ],
      [
        "Why we use it",
        [
          "To reply to you and prepare a quote",
          "To plan, build and support your project if you work with us",
          "To keep the records we need for our business and by law",
        ],
        "We do not sell your information, and we do not send you marketing emails unless you ask for them.",
      ],
      [
        "Services that help us",
        "Some other companies handle information for us, or for you, when you use this website:",
        [
          "FormSubmit passes the contact form on to our email inbox",
          "Zoho runs our email",
          "GitHub Pages hosts this website and may record technical details, such as your IP address, to keep it safe",
          "Google Fonts sends the lettering to your browser, so Google can see your IP address",
          "WhatsApp and Instagram, if you choose to open those links",
        ],
        "They may keep information outside Nepal, and each has its own privacy policy. We may also share information if the law requires it.",
      ],
      [
        "Cookies and your browser",
        "This website does not set cookies, show ads or use tracking tools.",
        "It keeps a few small notes in your own browser: the times you last sent the contact form, so nobody can flood it with messages, and sometimes which testimonial to open next. You can delete them at any time in your browser settings.",
        "What you type to Dev, our robot helper, is answered inside your browser. It is not sent to us or saved.",
      ],
      [
        "How long we keep it",
        "We keep messages and project details for as long as we need them to answer you, do the work, support it, and meet our legal duties. After that we delete them.",
      ],
      [
        "How we protect it",
        "The website uses a secure connection, and only the people who need your details for their work may use them. No website or email is perfectly safe, so we cannot promise complete security.",
      ],
      [
        "Your choices",
        "You can ask us to show you the information we have about you, correct it or delete it. Write to us and we will help you. We may have to keep some records if the law asks for it.",
      ],
      [
        "Children",
        "Our services are for businesses. We do not knowingly collect information from children. If you think a child has sent us their details, tell us and we will delete them.",
      ],
      [
        "Changes",
        "If this policy changes, we will put the new version on this page with a new date at the top.",
      ],
      ["Contact us", `Questions about your privacy? ${CONTACT}`],
    ],
  },
  terms: {
    title: "Terms & Conditions",
    intro: "The simple rules for using this website and for working with us.",
    sections: [
      [
        "About these terms",
        "These terms are between you and The Devpers, a web and digital agency in Nepal. By using this website you agree to them. If you do not agree, please do not use the website.",
        "When we work on a project for you, we also agree a written quote or contract. If it says something different from this page, the quote or contract comes first.",
      ],
      [
        "Our services",
        "We design and build websites, web apps, online stores and mobile apps, and we offer branding, UI/UX design, motion and video, digital marketing, SEO, cyber security, cloud hosting and support. What is included in your project is written in your quote.",
      ],
      [
        "Prices and estimates",
        "Prices on the Packages page are estimates, not final quotes. We confirm the full price with you before any work starts.",
        "Money paid to others for you, such as ad spend on Meta or Google, is not included unless your quote says so.",
      ],
      [
        "Payment",
        "Your quote says how much to pay, when and how. It also says what happens if a project is cancelled or changed. This website does not take payments.",
      ],
      [
        "Working together",
        "To keep your project on time, we need you to:",
        [
          "Send us the text, pictures and access we ask for",
          "Give feedback and approvals in good time",
          "Make sure you have the right to use everything you send us",
        ],
        "The timelines on this website are usual times, not promises. We agree the timeline for your project before we start. Work that is not in the quote may change the price and the timeline, and we will agree that with you first.",
      ],
      [
        "Who owns the work",
        "When the project is finished and paid for, the website, the code, the designs and the domain we made or bought for you are yours.",
        "Fonts, photos, plugins and open-source code made by others stay under their own licences.",
      ],
      [
        "This website",
        "The text, designs, logo, pictures and Dev the robot on this website belong to The Devpers or to the people who let us use them. Please do not copy or sell them without asking us.",
        "Some of the work we show is our own concept work and is marked that way.",
      ],
      [
        "Using the website fairly",
        "Please do not:",
        [
          "Try to break into, damage or overload the website",
          "Send spam, false information or harmful files",
          "Use it for anything that is against the law",
        ],
      ],
      [
        "Dev, our robot helper",
        "Dev gives quick, general answers from the information on this website and can make mistakes. For a decision about your project, please ask a person in our team.",
      ],
      [
        "Results we cannot promise",
        "We do our work with care, but search rankings, sales, ad results and complete security depend on many things we do not control. We do not promise a certain result unless it is written in your contract.",
      ],
      [
        "Links and other services",
        "Our website and projects may link to or use services run by other companies. They have their own terms, and we are not responsible for what they do.",
      ],
      [
        "Our responsibility",
        "We try to keep this website correct and working, but we offer it as it is. As far as the law allows, we are not responsible for losses that come from using it. Nothing here takes away rights that the law gives you.",
      ],
      [
        "Law",
        "The laws of Nepal apply to these terms. If there is a problem, please talk to us first so we can try to solve it together. If we cannot, the courts of Nepal will decide.",
      ],
      [
        "Changes",
        "We may update these terms. The newest version is always on this page, with its date at the top. A signed quote or contract does not change unless we both agree.",
      ],
      ["Contact us", `Questions about these terms? ${CONTACT}`],
    ],
  },
};
