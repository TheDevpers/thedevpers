import { GOOGLE_FORM } from "../data/contact.js";

/** Longest value we accept for each field (the inputs also stop typing at these lengths). */
export const LIMITS = {
  name: 80,
  company: 100,
  mobile: 20,
  email: 100,
  location: 100,
  message: 2000,
  estimate: 3000,
};

/**
 * Makes visitor text safe to store and show:
 * - removes invisible control characters (keeps normal line breaks),
 * - trims and cuts it to `max` characters,
 * - stops spreadsheet formula injection: answers land in a Google Sheet, so a value that
 *   starts with = + - @ (which a spreadsheet could run as a formula) gets a ' in front.
 * React already escapes text on the page, so nothing typed here can run as code on the site.
 */
export function clean(value, max = 500) {
  let s = String(value ?? "")
    .normalize("NFC")
    // eslint-disable-next-line no-control-regex
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F​-‏‪-‮⁦-⁩]/g, "")
    .replace(/\r\n?/g, "\n")
    .trim()
    .slice(0, max);
  if (/^[=+\-@\t]/.test(s)) {
    s = `'${s}`;
  }
  return s;
}

/** True once the Google Form address and its field ids are filled in (data/contact.js). */
export const googleFormReady = () =>
  /^https:\/\/docs\.google\.com\/forms\/d\/e\/[\w-]+\/formResponse$/.test(GOOGLE_FORM.action) &&
  Object.values(GOOGLE_FORM.entries).every((id) => /^entry\.\d+$/.test(id));

/**
 * Sends one enquiry to the Google Form. Google doesn't let a website read the reply, so the
 * request is sent "no-cors": if the network call itself works we treat it as delivered
 * (answers appear in the form's Responses tab and its linked Google Sheet).
 */
export async function sendToGoogleForm(values) {
  if (!googleFormReady()) {
    return false;
  }
  const body = new URLSearchParams();
  Object.entries(GOOGLE_FORM.entries).forEach(([key, entry]) => {
    body.append(entry, clean(values[key] ?? "", LIMITS[key] ?? 500));
  });
  try {
    await fetch(GOOGLE_FORM.action, { method: "POST", mode: "no-cors", body });
    return true;
  } catch {
    return false;
  }
}
