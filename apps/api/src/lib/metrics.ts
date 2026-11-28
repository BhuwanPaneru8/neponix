import type { FastifyInstance, FastifyRequest } from "fastify";

export interface MetricsSnapshot {
  uptimeSec: number;
  inFlight: number;
  totalRequests: number;
  slowRequests: number;
  statusClasses: {
    "2xx": number;
    "3xx": number;
    "4xx": number;
    "5xx": number;
  };
  latencyMs: {
    sampleCount: number;
    p50: number;
    p95: number;
    p99: number;
    max: number;
  };
  memoryMb: {
    rss: number;
    heapUsed: number;
  };
}

export interface MetricsCollector {
  slowRequestMs: number;
  onRequestStart(): void;
  onRequestEnd(statusCode: number, durationMs: number): void;
  snapshot(): MetricsSnapshot;
}

const DEFAULT_MAX_SAMPLES = 1000;
const DEFAULT_SLOW_REQUEST_MS = 500;

function roundMs(value: number): number {
  return Math.round(value * 100) / 100;
}

function roundMb(bytes: number): number {
  return Math.round((bytes / (1024 * 1024)) * 10) / 10;
}

function percentile(sorted: readonly number[], p: number): number {
  if (sorted.length === 0) return 0;
  const rank = Math.ceil((p / 100) * sorted.length) - 1;
  const idx = Math.max(0, Math.min(sorted.length - 1, rank));
  return sorted[idx] ?? 0;
}

/**
 * Collects bounded in-process HTTP throughput, status-class counts, and latency percentiles
 * using a fixed-capacity ring buffer so memory usage never grows with uptime.
 */
export function createMetricsCollector(options?: {
  maxLatencySamples?: number;
  slowRequestMs?: number;
}): MetricsCollector {
  const maxSamples = Math.max(1, options?.maxLatencySamples ?? DEFAULT_MAX_SAMPLES);
  const slowRequestMs = Math.max(1, options?.slowRequestMs ?? DEFAULT_SLOW_REQUEST_MS);

  const ring = new Float64Array(maxSamples);
  let sampleCount = 0;
  let writeIdx = 0;

  let inFlight = 0;
  let totalRequests = 0;
  let slowRequests = 0;
  const statusClasses = {
    "2xx": 0,
    "3xx": 0,
    "4xx": 0,
    "5xx": 0,
  };

  return {
    slowRequestMs,

    onRequestStart() {
      inFlight += 1;
    },

    onRequestEnd(statusCode: number, durationMs: number) {
      if (inFlight > 0) inFlight -= 1;
      totalRequests += 1;
      if (durationMs >= slowRequestMs) slowRequests += 1;

      if (statusCode >= 500) statusClasses["5xx"] += 1;
      else if (statusCode >= 400) statusClasses["4xx"] += 1;
      else if (statusCode >= 300) statusClasses["3xx"] += 1;
      else if (statusCode >= 200) statusClasses["2xx"] += 1;

      const clamped = Number.isFinite(durationMs) && durationMs >= 0 ? durationMs : 0;
      ring[writeIdx] = clamped;
      writeIdx = (writeIdx + 1) % maxSamples;
      if (sampleCount < maxSamples) sampleCount += 1;
    },

    snapshot(): MetricsSnapshot {
      const mem = process.memoryUsage();
      if (sampleCount === 0) {
        return {
          uptimeSec: Math.round(process.uptime()),
          inFlight,
          totalRequests,
          slowRequests,
          statusClasses: { ...statusClasses },
          latencyMs: { sampleCount: 0, p50: 0, p95: 0, p99: 0, max: 0 },
          memoryMb: { rss: roundMb(mem.rss), heapUsed: roundMb(mem.heapUsed) },
        };
      }

      const sorted = Array.from(ring.subarray(0, sampleCount)).sort((a, b) => a - b);
      const max = sorted[sorted.length - 1] ?? 0;

      return {
        uptimeSec: Math.round(process.uptime()),
        inFlight,
        totalRequests,
        slowRequests,
        statusClasses: { ...statusClasses },
        latencyMs: {
          sampleCount,
          p50: roundMs(percentile(sorted, 50)),
          p95: roundMs(percentile(sorted, 95)),
          p99: roundMs(percentile(sorted, 99)),
          max: roundMs(max),
        },
        memoryMb: {
          rss: roundMb(mem.rss),
          heapUsed: roundMb(mem.heapUsed),
        },
      };
    },
  };
}

/** Records request timing, sets `x-response-time-ms`, and warns on requests exceeding `slowRequestMs`. */
export function registerRequestMetrics(app: FastifyInstance, collector: MetricsCollector): void {
  const startTimes = new WeakMap<FastifyRequest, bigint>();

  app.addHook("onRequest", async (request) => {
    startTimes.set(request, process.hrtime.bigint());
    collector.onRequestStart();
  });

  app.addHook("onSend", async (request, reply, payload) => {
    const start = startTimes.get(request);
    if (start !== undefined) {
      const elapsedMs = Number(process.hrtime.bigint() - start) / 1_000_000;
      reply.header("x-response-time-ms", roundMs(elapsedMs).toFixed(2));
    }
    return payload;
  });

  app.addHook("onResponse", async (request, reply) => {
    const start = startTimes.get(request);
    const durationMs = start !== undefined ? Number(process.hrtime.bigint() - start) / 1_000_000 : 0;
    collector.onRequestEnd(reply.statusCode, durationMs);
    if (durationMs >= collector.slowRequestMs) {
      request.log.warn(
        {
          method: request.method,
          url: request.routeOptions?.url ?? request.url.split("?")[0],
          statusCode: reply.statusCode,
          durationMs: roundMs(durationMs),
        },
        "slow request",
      );
    }
  });
}
