/**
 * Sign-in calls for learners (D-131): email with a code from the inbox, Google, password reset by
 * code, and the mobile number. Errors come back with Better Auth's stable `code`, so the page can
 * say exactly what went wrong.
 */
export class AuthError extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
    message: string,
  ) {
    super(message);
  }
}

async function call<T>(path: string, body?: object): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`/v1/auth${path}`, {
      method: body ? "POST" : "GET",
      credentials: "include",
      headers: body ? { "content-type": "application/json" } : {},
      ...(body ? { body: JSON.stringify(body) } : {}),
    });
  } catch {
    throw new AuthError(0, "NETWORK", "No connection");
  }
  const data = (await res.json().catch(() => null)) as { code?: string; message?: string } | null;
  if (!res.ok)
    throw new AuthError(res.status, data?.code ?? "UNKNOWN", data?.message ?? `Failed (${res.status})`);
  return data as T;
}

export interface AuthOptions {
  google: boolean;
  emailCode: boolean;
}

export const authApi = {
  options: async (): Promise<AuthOptions> => {
    try {
      const res = await fetch("/v1/auth-options", { credentials: "include" });
      if (res.ok) return (await res.json()) as AuthOptions;
    } catch {
      // Offline: offer email only.
    }
    return { google: false, emailCode: true };
  },
  signIn: (email: string, password: string) => call<{ user: unknown }>("/sign-in/email", { email, password }),
  signUp: (input: { name: string; email: string; password: string; phoneNumber: string }) =>
    call<{ user: unknown }>("/sign-up/email", input),
  verifyEmail: (email: string, otp: string) =>
    call<{ user: unknown }>("/email-otp/verify-email", { email, otp }),
  sendCode: (email: string) =>
    call<{ success: boolean }>("/email-otp/send-verification-otp", { email, type: "email-verification" }),
  requestReset: (email: string) => call<{ success: boolean }>("/email-otp/request-password-reset", { email }),
  resetPassword: (email: string, otp: string, password: string) =>
    call<{ success: boolean }>("/email-otp/reset-password", { email, otp, password }),
  /** Starts "Continue with Google": the browser leaves for Google and comes back to `returnTo`. */
  google: async (returnTo: string) => {
    const origin = window.location.origin;
    const res = await call<{ url?: string }>("/sign-in/social", {
      provider: "google",
      callbackURL: `${origin}${returnTo}`,
      newUserCallbackURL: `${origin}/account/complete`,
      errorCallbackURL: `${origin}/account?error=google`,
    });
    if (res.url) window.location.assign(res.url);
  },
  updatePhone: (phoneNumber: string) => call<{ status: boolean }>("/update-user", { phoneNumber }),
  /** Other devices are signed out by the server whenever a password changes (SR-1). */
  changePassword: (currentPassword: string, newPassword: string) =>
    call<{ token?: string }>("/change-password", { currentPassword, newPassword, revokeOtherSessions: true }),
};

/** A friendly sentence for an auth error code (D-131). */
export function authErrorMessage(err: unknown): string {
  if (!(err instanceof AuthError)) return "Something went wrong. Please try again.";
  switch (err.code) {
    case "NETWORK":
      return "You're offline. Connect to the internet and try again.";
    case "INVALID_EMAIL_OR_PASSWORD":
      return "That email and password don't match. Check them, or reset your password.";
    case "USER_ALREADY_EXISTS":
    case "USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL":
      return "An account with this email already exists. Sign in instead.";
    case "INVALID_PHONE_NUMBER":
      return "Enter a valid mobile number, such as 98XXXXXXXX.";
    case "INVALID_OTP":
      return "That code isn't right. Check the email and try again.";
    case "OTP_EXPIRED":
      return "That code has expired. Ask for a new one.";
    case "TOO_MANY_ATTEMPTS":
      return "Too many tries. Ask for a new code.";
    case "INVALID_PASSWORD":
      return "Your current password isn't right.";
    case "CREDENTIAL_ACCOUNT_NOT_FOUND":
      return "This account has no password yet. Set one with a code from your email.";
    case "PASSWORD_TOO_SHORT":
      return "Use at least 12 characters for your password.";
    case "EMAIL_NOT_VERIFIED":
      return "Confirm your email first. We've sent you a code.";
    default:
      return err.status === 429
        ? "Too many tries. Wait a minute and try again."
        : err.message || "Something went wrong.";
  }
}

/** True when a number looks like a Nepali mobile (the server checks again). */
export const looksLikeMobile = (raw: string) => /^(\+?977)?0?9[78]\d{8}$/.test(raw.replace(/[\s\-().]/g, ""));
