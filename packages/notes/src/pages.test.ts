import { describe, expect, it } from "vitest";
import { countPages } from "./pages.js";

const pdf = (body: string) => new TextEncoder().encode(`%PDF-1.4\n${body}\n%%EOF`);

describe("countPages", () => {
  it("counts page objects and ignores the page tree", () => {
    const body = [
      "1 0 obj << /Type /Pages /Kids [2 0 R 3 0 R] /Count 2 >> endobj",
      "2 0 obj << /Type /Page /Parent 1 0 R >> endobj",
      "3 0 obj <</Type/Page/Parent 1 0 R>> endobj",
    ].join("\n");
    expect(countPages(pdf(body))).toBe(2);
  });

  it("is zero for a file with no pages", () => {
    expect(countPages(pdf("1 0 obj << /Type /Catalog >> endobj"))).toBe(0);
  });
});
