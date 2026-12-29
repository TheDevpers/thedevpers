import { EMAIL, EMAIL_2, PHONES_TEXT } from "./contact.js";

/**
 * Privacy Policy and Terms & Conditions. Keep them true: change the text when the site changes
 * (another host, analytics, a new form service, online payment …), and then change UPDATED too.
 * A section is [heading, ...parts]; a part is a paragraph, or a list when it is an array.
 */
export const UPDATED = "29 December 2026";

const CONTACT = `Email ${EMAIL} or ${EMAIL_2}, or call or WhatsApp ${PHONES_TEXT}.`;

export const LEGAL = {
  privacy: {
    title: "Privacy Policy",
    intro:
      "What information The Devpers gets when you use this website, why it is needed, and what you can ask for.",
    sections: [
      [
        "Who is behind this website",
        "The Devpers is a creative and digital company in Nepal. In this policy, “us” and “our” mean The Devpers, and “you” means anyone who visits this website or contacts us.",
      ],
      [
        "What you give us",
        "The Devpers only gets your details when you send them. The contact form asks for:",
        [
          "Your name, phone number and email address",
          "Your business name, budget and expected start date, if you choose to add them",
          "The type of project, and your message",
          "Your price estimate, if you send one from the Packages page",
        ],
        "If you call, email or message us on WhatsApp or Instagram, The Devpers also gets what you share there.",
        "Please do not send passwords, card numbers or other secret information through the form.",
      ],
      [
        "Why it is used",
        [
          "To reply to you and prepare a quote",
          "To plan, build and support your project if you work with us",
          "To keep the records needed for our business and by law",
        ],
        "The Devpers does not sell your information, and does not send you marketing emails unless you ask for them.",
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
        "They may keep information outside Nepal, and each has its own privacy policy. Information may also be shared if the law requires it.",
      ],
      [
        "Cookies and your browser",
        "This website does not set cookies, show ads or use tracking tools.",
        "It keeps a few small notes in your own browser: the times you last sent the contact form, so nobody can flood it with messages, and sometimes which testimonial to open next. You can delete them at any time in your browser settings.",
        "What you type to Dev, our robot helper, is answered inside your browser. It is not sent to us or saved.",
      ],
      [
        "How long it is kept",
        "Messages and project details are kept for as long as they are needed to answer you, do the work, support it, and meet our legal duties. After that they are deleted.",
      ],
      [
        "How it is protected",
        "The website uses a secure connection, and only the people who need your details for their work may use them. No website or email is perfectly safe, so complete security cannot be promised.",
      ],
      [
        "Your choices",
        "You can ask to see the information The Devpers has about you, or to have it corrected or deleted. Write to us and you will get help. Some records may have to be kept if the law asks for it.",
      ],
      [
        "Children",
        "Our services are for businesses. The Devpers does not knowingly collect information from children. If you think a child has sent us their details, tell us and they will be deleted.",
      ],
      ["Changes", "If this policy changes, the new version will be on this page with a new date at the top."],
      ["Contact us", `Questions about your privacy? ${CONTACT}`],
    ],
  },
  terms: {
    title: "Terms & Conditions",
    intro: "The simple rules for using this website and for working with us.",
    sections: [
      [
        "About these terms",
        "These terms are between you and The Devpers, a creative and digital company in Nepal. By using this website you agree to them. If you do not agree, please do not use the website.",
        "For every project there is also a written quote or contract, agreed with you. If it says something different from this page, the quote or contract comes first.",
      ],
      [
        "Our services",
        "The Devpers offers branding, website development, software development, digital marketing and cybersecurity, including online stores, web and mobile apps, UI/UX design, motion and video, SEO, cloud hosting and support. What is included in your project is written in your quote.",
      ],
      [
        "Prices and estimates",
        "Prices on the Packages page are estimates, not final quotes. The full price is confirmed with you before any work starts.",
        "Money paid to others for you, such as ad spend on Meta or Google, is not included unless your quote says so.",
      ],
      [
        "Payment",
        "Your quote says how much to pay, when and how. It also says what happens if a project is cancelled or changed. This website does not take payments.",
      ],
      [
        "Working together",
        "To keep your project on time, please:",
        [
          "Send us the text, pictures and access the project needs",
          "Give feedback and approvals in good time",
          "Make sure you have the right to use everything you send us",
        ],
        "The timelines on this website are usual times, not promises. The timeline for your project is agreed before work starts. Work that is not in the quote may change the price and the timeline, and that is agreed with you first.",
      ],
      [
        "Who owns the work",
        "When the project is finished and paid for, the website, the code, the designs and the domain made or bought for you are yours.",
        "Fonts, photos, plugins and open-source code made by others stay under their own licences.",
      ],
      [
        "This website",
        "The text, designs, logo, pictures and Dev the robot on this website belong to The Devpers or to the people who let us use them. Please do not copy or sell them without asking us.",
        "Some of the work shown is our own concept work and is marked that way.",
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
        "Results that cannot be promised",
        "The work is done with care, but search rankings, sales, ad results and complete security depend on many things outside our control. A certain result is only promised if it is written in your contract.",
      ],
      [
        "Links and other services",
        "Our website and projects may link to or use services run by other companies. They have their own terms, and The Devpers is not responsible for what they do.",
      ],
      [
        "Our responsibility",
        "This website is kept as correct and working as possible, but it is offered as it is. As far as the law allows, The Devpers is not responsible for losses that come from using it. Nothing here takes away rights that the law gives you.",
      ],
      [
        "Law",
        "The laws of Nepal apply to these terms. If there is a problem, please talk to us first so it can be solved together. If that does not work, the courts of Nepal will decide.",
      ],
      [
        "Changes",
        "These terms may be updated. The newest version is always on this page, with its date at the top. A signed quote or contract does not change unless both sides agree.",
      ],
      ["Contact us", `Questions about these terms? ${CONTACT}`],
    ],
  },
};
