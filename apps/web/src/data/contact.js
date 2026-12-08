/** Contact details used across the site (menu, footer, contact form, recent works). */
export const EMAIL = "thedevpersofficial@gmail.com";
export const PHONE = "9741669109";
/** Dial link (Nepal +977). */
export const PHONE_TEL = "tel:+9779741669109";
/** WhatsApp chat link for the same number; `text` pre-fills the message. */
export const whatsapp = (text = "") =>
  `https://wa.me/9779741669109${text ? `?text=${encodeURIComponent(text)}` : ""}`;
/** Instagram profile. Put the account name here (without @) and the Instagram buttons appear. */
export const INSTAGRAM = "thedevpers";
export const instagramUrl = () => (INSTAGRAM ? `https://www.instagram.com/${INSTAGRAM}/` : "");
/**
 * Contact form -> Google Form. Every enquiry is saved as a response of this Google Form
 * (Responses tab; turn on "Get email notifications" there to be e-mailed about each one).
 *
 * The ids below belong to the form's questions (Name, Email, Company name, Mobile number,
 * Service you want, Description). If a question is added, removed or re-created in Google
 * Forms, its id changes: open the form's "Get pre-filled link" to read the new entry.NNN.
 */
export const GOOGLE_FORM = {
  action:
    "https://docs.google.com/forms/d/e/1FAIpQLSfNMrYpQn-WBNPQd38bsz5FgMR-Im8wvX7pHfjoYUXgn2HMkA/formResponse",
  entries: {
    name: "entry.1243451556",
    email: "entry.492587046",
    company: "entry.2045092712",
    mobile: "entry.637850861",
    service: "entry.908816820",
    description: "entry.1035615202",
  },
  /** "Service you want" is multiple choice: these must match its options exactly. */
  serviceOptions: {
    "Website & Software Development": "Website development / App development",
    "Digital Marketing": "Digital Marketing",
    "Cyber Security": "Cyber Security packages",
  },
};
