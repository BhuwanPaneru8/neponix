/** A failure the API reports to clients as RFC 9457 problem details with a stable code. */
export class AppError extends Error {
  readonly status: number;
  readonly code: string;
  /** Row- or field-level problems, included in the problem details as `errors`. */
  readonly errors: { row?: number; message: string }[] | undefined;

  constructor(status: number, code: string, message: string, errors?: { row?: number; message: string }[]) {
    super(message);
    this.name = "AppError";
    this.status = status;
    this.code = code;
    this.errors = errors;
  }
}

export const badRequest = (code: string, message: string) => new AppError(400, code, message);
export const unauthorized = () => new AppError(401, "unauthorized", "Sign-in required");
export const forbidden = () => new AppError(403, "forbidden", "You do not have permission to do this");
export const notFound = (what: string) => new AppError(404, "not_found", `${what} not found`);
export const conflict = (code: string, message: string) => new AppError(409, code, message);

/** True when a Postgres error (possibly wrapped by Drizzle) is a unique-constraint violation. */
export function isUniqueViolation(error: unknown): boolean {
  const pg = (error as { cause?: { code?: string }; code?: string }) ?? {};
  return pg.code === "23505" || pg.cause?.code === "23505";
}

/** True when a Postgres error (possibly wrapped by Drizzle) is a foreign-key violation. */
export function isForeignKeyViolation(error: unknown): boolean {
  const pg = (error as { cause?: { code?: string }; code?: string }) ?? {};
  return pg.code === "23503" || pg.cause?.code === "23503";
}
