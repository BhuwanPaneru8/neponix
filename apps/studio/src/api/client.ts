import { ProblemDetails } from "@elearning/contracts";
import type { z } from "zod";

/** An API failure carrying the RFC 9457 problem details code, message and any row-level errors. */
export class ApiError extends Error {
  readonly status: number;
  readonly code: string;
  readonly errors: { row?: number | undefined; message: string }[] | undefined;

  constructor(
    status: number,
    code: string,
    message: string,
    errors?: { row?: number | undefined; message: string }[],
  ) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
    this.errors = errors;
  }
}

type Method = "GET" | "POST" | "PATCH" | "PUT" | "DELETE";

async function toApiError(res: Response): Promise<ApiError> {
  const json: unknown = await res.json().catch(() => null);
  const parsed = ProblemDetails.safeParse(json);
  if (parsed.success) {
    const { status, code, title, detail, errors } = parsed.data;
    return new ApiError(status, code, code === "validation_failed" && detail ? detail : title, errors);
  }
  // Better Auth errors use { message, code } rather than problem details.
  const auth = json as { message?: string; code?: string } | null;
  if (res.status === 413) return new ApiError(413, "too_large", "The file is too large");
  return new ApiError(
    res.status,
    auth?.code ?? "http_error",
    auth?.message ?? `Request failed (${res.status})`,
  );
}

/**
 * Calls the API (same origin; the dev server proxies /v1). Sends the session cookie, parses the
 * response with the shared contract schema, and turns problem details into ApiError.
 */
export async function request<T>(
  method: Method,
  path: string,
  schema: z.ZodType<T> | null,
  body?: unknown,
): Promise<T> {
  const res = await fetch(path, {
    method,
    credentials: "include",
    headers: body === undefined ? {} : { "content-type": "application/json" },
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  });
  if (!res.ok) throw await toApiError(res);
  if (schema === null || res.status === 204) return undefined as T;
  return schema.parse(await res.json());
}

/** Sends a file as the raw request body (used for image upload). */
export async function upload<T>(path: string, file: Blob, schema: z.ZodType<T>): Promise<T> {
  const res = await fetch(path, {
    method: "POST",
    credentials: "include",
    headers: { "content-type": file.type || "application/octet-stream" },
    body: file,
  });
  if (!res.ok) throw await toApiError(res);
  return schema.parse(await res.json());
}

/** Downloads a file response (for example a CSV export) and saves it with the server's name. */
export async function download(path: string, fallbackName: string): Promise<void> {
  const res = await fetch(path, { credentials: "include" });
  if (!res.ok) throw await toApiError(res);
  const name = /filename="([^"]+)"/.exec(res.headers.get("content-disposition") ?? "")?.[1] ?? fallbackName;
  saveBlob(await res.blob(), name);
}

/** Saves a blob through a temporary link; nothing is uploaded anywhere. */
export function saveBlob(blob: Blob, name: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
