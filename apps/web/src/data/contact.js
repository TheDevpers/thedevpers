/** Contact details used across the site (menu, footer, contact form, recent works). */
export const EMAIL = "info@thedevpers.tech";
export const EMAIL_2 = "thedevpers@thedevpers.tech";
/** Our numbers as people see them, always with +977 in front. The first one is on the WhatsApp buttons. */
export const PHONES = ["+977 9741669109", "+977 9818070497"];
/** Both in a sentence: "+977 … or +977 …". */
export const PHONES_TEXT = PHONES.join(" or ");
/** The link that calls a number. */
export const tel = (n) => `tel:${n.replace(/ /g, "")}`;
/** WhatsApp chat link for the first number; `text` pre-fills the message. */
export const whatsapp = (text = "") =>
  `https://wa.me/9779741669109${text ? `?text=${encodeURIComponent(text)}` : ""}`;
/** Instagram profile. Put the account name here (without @) and the Instagram buttons appear. */
export const INSTAGRAM = "thedevpers";
export const instagramUrl = () => (INSTAGRAM ? `https://www.instagram.com/${INSTAGRAM}/` : "");
/**
 * Contact form -> our Zoho inbox (EMAIL). The site has no server, so FormSubmit (formsubmit.co)
 * passes each enquiry on as an e-mail. The first message ever sent makes FormSubmit e-mail an
 * "Activate Form" link to EMAIL; until someone clicks it, nothing is delivered. Changing EMAIL
 * or the site's address needs a new activation.
 */
export const FORM_ENDPOINT = `https://formsubmit.co/ajax/${EMAIL}`;
