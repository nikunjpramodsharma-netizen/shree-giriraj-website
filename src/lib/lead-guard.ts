/**
 * Spam checks for the enquiry form, shared by the form and the /api/lead route.
 *
 * WHY THIS EXISTS
 *
 * On 24 November 2026 two bot submissions reached the lead sheet. They left
 * the honeypot empty, filled the phone field with Latin words ("tamen", "ab")
 * and used a throwaway mail domain. The honeypot alone was not enough, so
 * three cheap checks sit behind it. None of them adds a step for a real
 * visitor:
 *
 * 1. The phone, when given, must be a real number: 10 to 15 digits, written
 *    only with digits, spaces, "+", brackets, dots or hyphens. A person who
 *    mistypes is told to check it; nothing is silently lost.
 * 2. A form sent within MIN_FILL_MS of the page opening is a bot. Nobody types
 *    a name and a number that fast. It is dropped with a pretend success, so
 *    the bot learns nothing.
 * 3. Known throwaway mail domains are dropped the same way.
 */

/** Faster than this from the form appearing to the send is not a person. */
export const MIN_FILL_MS = 3000;

/** Throwaway inbox services. Only domains that real buyers never use. */
const DISPOSABLE_DOMAINS = [
  "mailchuwee.com",
  "mailinator.com",
  "guerrillamail.com",
  "sharklasers.com",
  "grr.la",
  "10minutemail.com",
  "temp-mail.org",
  "tempmail.com",
  "tempmailo.com",
  "yopmail.com",
  "trashmail.com",
  "getnada.com",
  "dispostable.com",
  "maildrop.cc",
  "mohmal.com",
  "emailondeck.com",
  "throwawaymail.com",
  "fakeinbox.com",
  "mailnesia.com",
  "mintemail.com",
  "spamgourmet.com",
  "mailcatch.com",
];

/** True when the text is a believable phone number (10 to 15 digits). */
export function isValidPhone(raw: string): boolean {
  const v = raw.trim();
  if (!/^[0-9+().\s-]+$/.test(v)) return false;
  const digits = v.replace(/\D/g, "").length;
  return digits >= 10 && digits <= 15;
}

/** True when the email belongs to a known throwaway inbox service. */
export function isDisposableEmail(raw: string | undefined): boolean {
  if (!raw) return false;
  const domain = raw.trim().toLowerCase().split("@")[1] ?? "";
  return DISPOSABLE_DOMAINS.some((d) => domain === d || domain.endsWith("." + d));
}

/** True when the form was sent too fast to have been typed by a person. */
export function sentTooFast(elapsedMs: unknown): boolean {
  // Older cached pages send no timing; let those through rather than lose a lead.
  if (typeof elapsedMs !== "number" || !Number.isFinite(elapsedMs)) return false;
  return elapsedMs >= 0 && elapsedMs < MIN_FILL_MS;
}

/**
 * Make a value safe to land in a Google Sheet cell.
 *
 * Sheets reads a cell that starts with =, +, - or @ as a formula. A phone
 * typed as "+91 98765 43210" became "#ERROR!" in the lead sheet on 4 December
 * 2026, losing the number. A leading apostrophe tells Sheets to keep the text
 * as typed and is not shown in the cell. This also stops formula injection.
 */
export function toSheetText(value: string | undefined): string | undefined {
  if (value === undefined) return undefined;
  return /^[=+\-@]/.test(value) ? "'" + value : value;
}
