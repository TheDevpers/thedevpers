import { FORM_ENDPOINT } from "../data/contact.js";

/** Longest value we accept for each field (the inputs also stop typing at these lengths). */
export const LIMITS = {
  name: 80,
  company: 100,
  mobile: 20,
  email: 100,
  budget: 80,
  start: 80,
  message: 2000,
  estimate: 3000,
};

/**
 * Makes visitor text safe to store and show:
 * - removes invisible control characters (keeps normal line breaks),
 * - trims and cuts it to `max` characters.
 * React already escapes text on the page, so nothing typed here can run as code on the site.
 */
export function clean(value, max = 500) {
  return (
    String(value ?? "")
      .normalize("NFC")
      // eslint-disable-next-line no-control-regex
      .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F​-‏‪-‮⁦-⁩]/g, "")
      .replace(/\r\n?/g, "\n")
      .trim()
      .slice(0, max)
  );
}

/**
 * E-mails one enquiry to our inbox. Replying to that e-mail answers the visitor.
 * values: { name, email, company, mobile, services: string[], budget, start, message, estimate }
 * Returns true only when the service confirms it accepted the message.
 */
export async function sendEnquiry(values) {
  const name = clean(values.name, LIMITS.name);
  const oneLine = (s) => s.replace(/\s+/g, " ");
  const data = {
    _subject: oneLine(`New project enquiry from ${name}${values.company ? ` (${values.company})` : ""}`),
    _template: "table",
    _captcha: "false",
    name,
    email: clean(values.email, LIMITS.email), // becomes the reply-to address
    Phone: clean(values.mobile, LIMITS.mobile),
    Business: clean(values.company, LIMITS.company) || "-",
    "Project type": clean((values.services || []).join(", "), 200) || "-",
    "Approximate budget": clean(values.budget, LIMITS.budget) || "-",
    "Expected start": clean(values.start, LIMITS.start) || "-",
    message: clean(values.message, LIMITS.message) || "(no message)",
  };
  if (values.estimate) {
    data["Price estimate"] = clean(values.estimate, LIMITS.estimate);
  }
  try {
    const res = await fetch(FORM_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(data),
      signal: AbortSignal.timeout?.(20000),
    });
    const out = await res.json();
    return res.ok && String(out.success) === "true";
  } catch {
    return false;
  }
}
