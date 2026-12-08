import type { PublishedItem } from "@elearning/contracts";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";
import { FileRow } from "./FileRow.js";

const ASSET_ID = "00000000-0000-4000-8000-000000000777";

const docItem: PublishedItem = {
  itemId: "00000000-0000-4000-8000-000000000888",
  versionId: "00000000-0000-4000-8000-000000000999",
  kind: "document",
  questionType: null,
  role: "resource",
  body: {
    document: {
      assetId: ASSET_ID,
      type: "model_paper",
      language: "ne",
      pages: 6,
      bytes: 409600,
    },
  },
  meta: { title: "SEE Maths Model Paper 2081" },
  answer: null,
  publishedAt: "2026-12-01T00:00:00.000Z",
};

describe("FileRow thumbnails", () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it("renders a lazy first-page PDF thumbnail image", () => {
    render(
      <MemoryRouter>
        <FileRow item={docItem} />
      </MemoryRouter>,
    );
    const link = screen.getByRole("link", { name: /SEE Maths Model Paper 2081/ });
    const img = link.querySelector("img");
    expect(img).toBeTruthy();
    expect(img?.getAttribute("src")).toBe(`/v1/media/documents/${ASSET_ID}/preview-320.webp`);
    expect(img?.getAttribute("loading")).toBe("lazy");
    expect(link.querySelector(".file-row__thumb")).toBeTruthy();
  });

  it("falls back to the PDF badge if loading the thumbnail image fails", () => {
    render(
      <MemoryRouter>
        <FileRow item={docItem} />
      </MemoryRouter>,
    );
    const link = screen.getByRole("link", { name: /SEE Maths Model Paper 2081/ });
    const img = link.querySelector("img");
    expect(img).toBeTruthy();
    if (img) fireEvent.error(img);
    expect(link.querySelector("img")).toBeNull();
    const fallback = link.querySelector(".file-row__icon");
    expect(fallback?.textContent).toBe("PDF");
    expect(fallback?.classList.contains("file-row__icon--model_paper")).toBe(true);
  });

  it("skips loading thumbnail images when Data Saver is enabled", () => {
    vi.stubGlobal("navigator", Object.create(navigator, { connection: { value: { saveData: true } } }));
    render(
      <MemoryRouter>
        <FileRow item={docItem} />
      </MemoryRouter>,
    );
    const link = screen.getByRole("link", { name: /SEE Maths Model Paper 2081/ });
    expect(link.querySelector("img")).toBeNull();
    expect(link.querySelector(".file-row__icon")?.textContent).toBe("PDF");
  });
});
