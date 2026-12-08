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
 * (Responses tab + its Google Sheet; turn on "Get email notifications" there to be e-mailed).
 *
 * How to fill this in:
 *  1. Make a Google Form with these 8 "Short answer" / "Paragraph" questions, in any order:
 *     Name, Company, Mobile, Email, Location, Services, Message, Estimate.
 *  2. In the form: ⋮ > "Get pre-filled link", type 1 in every box, "Get link", copy it.
 *  3. The link looks like  https://docs.google.com/forms/d/e/FORM_ID/viewform?entry.111=1&entry.222=1…
 *     action  = https://docs.google.com/forms/d/e/FORM_ID/formResponse
 *     entries = each entry.NNN in the same order as the questions you filled in.
 * Until it is filled in, the form offers e-mail and WhatsApp instead.
 */
export const GOOGLE_FORM = {
  action: "",
  entries: {
    name: "",
    company: "",
    mobile: "",
    email: "",
    location: "",
    services: "",
    message: "",
    estimate: "",
  },
};
