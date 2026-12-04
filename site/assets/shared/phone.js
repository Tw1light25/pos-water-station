/* GENERATED FILE - do not edit.
 * Copied from /shared/ by scripts/prepare-site.js so the browser, the admin
 * and the Netlify functions all run identical code.
 * Edit the original in /shared/ instead.
 */

/**
 * Phone number rules.
 *
 * Philippine mobile numbers are 11 digits starting with 09 (09171234567).
 * The same rule is used by the admin, the customer site and the serverless
 * functions, so a number accepted in one place is accepted everywhere.
 *
 * Pure functions only - safe in Node and in the browser.
 */

export const PHONE_DIGITS = 11;

/** Strip everything except digits. "0917 123-4567" -> "09171234567". */
export function phoneDigits(value) {
  return String(value ?? '').replace(/\D/g, '');
}

/** Human message for a rejected number, or null when it is valid. */
export function phoneError(value) {
  const raw = String(value ?? '').trim();
  if (!raw) return null; // optional field: empty is fine

  const digits = phoneDigits(raw);
  if (!digits.length) return 'Phone number must be digits only.';
  if (digits.length !== PHONE_DIGITS) {
    return `Phone number must be exactly ${PHONE_DIGITS} digits (currently ${digits.length}).`;
  }
  if (!digits.startsWith('09')) return 'Phone number must start with 09.';
  return null;
}

/** True when the number passes every rule. */
export function isValidPhone(value) {
  return phoneError(value) === null;
}
