/**
 * Who may open the Darknote Setups dashboard.
 *
 * `OWNER_EMAILS` (env) wins when set; otherwise the built-in list below is used
 * so the site works without extra deployment configuration. Emails are not
 * secrets — access still requires signing in with that account.
 */
const BUILT_IN = [
  "alsphaltjimna@gmail.com",
  "darknotjimna@gmail.com",
  "welkamalsphalt@gmail.com",
  "jimnaalsphalt@gmail.com",
];

function parse(value: string | undefined): string[] {
  return (value || "")
    .split(/[,\s]+/)
    .map((entry) => entry.trim().toLowerCase())
    .filter(Boolean);
}

export function ownerEmails(): string[] {
  const fromEnv = parse(process.env.OWNER_EMAILS);
  return fromEnv.length ? fromEnv : BUILT_IN;
}

export function isOwnerEmail(email: string | null | undefined): boolean {
  if (!email) return false;
  return ownerEmails().includes(email.trim().toLowerCase());
}
