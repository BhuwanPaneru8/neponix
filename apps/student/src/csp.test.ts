/// <reference types="node" />
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import csp from "../../../deploy/csp.json" with { type: "json" };

// Vitest runs from the app folder; the Caddyfile is at the repository root.
const caddyfile = resolve(process.cwd(), "../../deploy/Caddyfile");

describe("Content-Security-Policy (D-079)", () => {
  it("is the same in production (Caddy) as in the preview server the end-to-end tests use", () => {
    const caddy = readFileSync(caddyfile, "utf8");
    expect(caddy).toContain(`header Content-Security-Policy "${csp.policy}"`);
  });

  it("allows only this site's own scripts, and no plugins or framing", () => {
    expect(csp.policy).toContain("script-src 'self';");
    expect(csp.policy).not.toMatch(/script-src[^;]*'unsafe-(inline|eval)'/);
    expect(csp.policy).toContain("object-src 'none'");
    expect(csp.policy).toContain("frame-ancestors 'none'");
  });
});
