/**
 * Sends Neponix's few emails: sign-up codes and password-reset codes (D-131). Resend's HTTP API in
 * production (no SDK, no SMTP connection to keep alive); without a key, development and tests log
 * the message instead so the code can be read from the server log. Production without a key fails
 * loudly rather than pretending a code was sent.
 */
export interface MailMessage {
  to: string;
  subject: string;
  text: string;
  html: string;
}

export interface Mailer {
  send(message: MailMessage): Promise<void>;
}

export interface MailerOptions {
  apiKey: string | undefined;
  from: string;
  environment: "development" | "test" | "production";
  log: (message: string) => void;
  fetchImpl?: typeof fetch;
}

export function createMailer(options: MailerOptions): Mailer {
  const { apiKey, from, environment, log } = options;
  const doFetch = options.fetchImpl ?? fetch;
  return {
    async send(message) {
      if (!apiKey) {
        if (environment === "production") throw new Error("Email is not configured (RESEND_API_KEY).");
        log(`[mail to ${message.to}] ${message.subject}\n${message.text}`);
        return;
      }
      const res = await doFetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { authorization: `Bearer ${apiKey}`, "content-type": "application/json" },
        body: JSON.stringify({
          from,
          to: [message.to],
          subject: message.subject,
          text: message.text,
          html: message.html,
        }),
        signal: AbortSignal.timeout(10_000),
      });
      if (!res.ok) throw new Error(`Email could not be sent (${res.status}).`);
    },
  };
}

const escapeHtml = (s: string) =>
  s.replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] ?? c,
  );

/** The email that carries a one-time code. Plain and short; no links to follow, nothing to click. */
export function codeEmail(kind: "verify" | "reset", code: string): Omit<MailMessage, "to"> {
  const subject =
    kind === "verify" ? `${code} is your Neponix code` : `${code} is your Neponix password reset code`;
  const lead =
    kind === "verify"
      ? "Use this code to finish creating your Neponix account:"
      : "Use this code to set a new password for your Neponix account:";
  const tail =
    kind === "verify"
      ? "If you didn't try to create an account, you can ignore this email."
      : "If you didn't ask to reset your password, you can ignore this email; your password stays the same.";
  const text = `${lead}\n\n${code}\n\nThe code expires in 10 minutes. Never share it with anyone.\n\n${tail}\n\nNeponix · neponix.com`;
  const html = `<!doctype html><html><body style="margin:0;padding:32px 16px;background:#f5f5f7;font-family:Inter,Segoe UI,Roboto,Arial,sans-serif;color:#1d1d1f">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0"><tr><td align="center">
<table role="presentation" width="100%" style="max-width:480px;background:#ffffff;border-radius:16px;padding:32px" cellspacing="0" cellpadding="0"><tr><td>
<p style="margin:0 0 24px;font-size:18px;font-weight:700;letter-spacing:-0.02em">Neponix</p>
<p style="margin:0 0 16px;font-size:16px;line-height:1.5">${escapeHtml(lead)}</p>
<p style="margin:0 0 16px;font-size:32px;font-weight:700;letter-spacing:0.18em">${escapeHtml(code)}</p>
<p style="margin:0 0 24px;font-size:14px;line-height:1.5;color:#50505a">The code expires in 10 minutes. Never share it with anyone.</p>
<p style="margin:0;font-size:13px;line-height:1.5;color:#6b6b74">${escapeHtml(tail)}</p>
</td></tr></table>
<p style="margin:16px 0 0;font-size:12px;color:#9a9aa3">Neponix · neponix.com</p>
</td></tr></table></body></html>`;
  return { subject, text, html };
}

/**
 * A Nepali mobile number in one form, +977 and ten digits starting 97 or 98, or null when it is
 * not one. Accepts spaces, dashes, a leading 0 and the +977 / 977 prefix.
 */
export function normalizeNepalMobile(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  let digits = raw.replace(/[\s\-().]/g, "");
  if (digits.startsWith("+977")) digits = digits.slice(4);
  else if (digits.startsWith("977") && digits.length === 13) digits = digits.slice(3);
  else if (digits.startsWith("0") && digits.length === 11) digits = digits.slice(1);
  return /^9[78]\d{8}$/.test(digits) ? `+977${digits}` : null;
}
