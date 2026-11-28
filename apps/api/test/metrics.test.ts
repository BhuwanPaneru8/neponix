import { describe, expect, it } from "vitest";
import { createMetricsCollector } from "../src/lib/metrics.js";

describe("createMetricsCollector", () => {
  it("tracks in-flight requests, status classes, and slow requests", () => {
    const metrics = createMetricsCollector({ maxLatencySamples: 20, slowRequestMs: 100 });
    metrics.onRequestStart();
    metrics.onRequestStart();
    expect(metrics.snapshot().inFlight).toBe(2);

    metrics.onRequestEnd(200, 12.4);
    expect(metrics.snapshot().inFlight).toBe(1);

    metrics.onRequestEnd(304, 4.1);
    metrics.onRequestStart();
    metrics.onRequestEnd(404, 150.5);
    metrics.onRequestStart();
    metrics.onRequestEnd(503, 250);

    const snap = metrics.snapshot();
    expect(snap.inFlight).toBe(0);
    expect(snap.totalRequests).toBe(4);
    expect(snap.slowRequests).toBe(2);
    expect(snap.statusClasses).toEqual({
      "2xx": 1,
      "3xx": 1,
      "4xx": 1,
      "5xx": 1,
    });
    expect(snap.latencyMs).toEqual({
      sampleCount: 4,
      p50: 12.4,
      p95: 250,
      p99: 250,
      max: 250,
    });
  });

  it("caps latency samples using a ring buffer when more than maxLatencySamples arrive", () => {
    const metrics = createMetricsCollector({ maxLatencySamples: 5, slowRequestMs: 1000 });
    // First 5 requests are high latency (500ms); next 5 overwrite them with 10..50ms.
    for (let i = 0; i < 5; i += 1) {
      metrics.onRequestStart();
      metrics.onRequestEnd(200, 500);
    }
    for (const ms of [10, 20, 30, 40, 50]) {
      metrics.onRequestStart();
      metrics.onRequestEnd(200, ms);
    }

    const snap = metrics.snapshot();
    expect(snap.totalRequests).toBe(10);
    expect(snap.latencyMs).toEqual({
      sampleCount: 5,
      p50: 30,
      p95: 50,
      p99: 50,
      max: 50,
    });
  });
});
