import { HealthResponse } from "@elearning/contracts";

/** Fetches API health; the dev server proxies /v1 to the local API. */
export async function fetchHealth(signal?: AbortSignal): Promise<HealthResponse> {
  const res = await fetch("/v1/health", signal ? { signal } : {});
  return HealthResponse.parse(await res.json());
}
