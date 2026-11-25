import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { App } from "./App.js";

afterEach(() => vi.unstubAllGlobals());

describe("App", () => {
  it("shows API status from the health endpoint", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () =>
        Response.json({
          status: "ok",
          version: "test",
          checks: { database: "up" },
          time: new Date().toISOString(),
        }),
      ),
    );
    render(<App />);
    expect(await screen.findByText("API: up")).toBeTruthy();
  });

  it("shows down when the API is unreachable", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => Promise.reject(new Error("offline"))),
    );
    render(<App />);
    expect(await screen.findByText("API: down")).toBeTruthy();
  });
});
