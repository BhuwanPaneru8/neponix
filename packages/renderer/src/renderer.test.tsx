import { fireEvent, render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { BlocksView } from "./blocks.js";

describe("BlocksView", () => {
  it("renders Nepali text with inline and display maths", () => {
    const { container } = render(
      <BlocksView
        locale="ne"
        blocks={[
          {
            type: "paragraph",
            inlines: [
              { t: "text", v: "बल " },
              { t: "math", v: "F = ma" },
            ],
          },
          { type: "math", latex: "a = \\frac{v-u}{t}" },
        ]}
      />,
    );
    expect(container.textContent).toContain("बल");
    expect(container.querySelectorAll(".katex")).toHaveLength(2);
    expect(container.querySelector(".el-math--display")).not.toBeNull();
    expect(container.querySelector(".el-blocks")?.getAttribute("lang")).toBe("ne");
  });

  it("shows **bold** and {{term|gloss}} left as raw text in older lessons as formatting (D-153)", () => {
    const { container } = render(
      <BlocksView
        locale="en"
        blocks={[
          {
            type: "paragraph",
            inlines: [{ t: "text", v: "In a {{Venn diagram|भेन-चित्र}}, **U** is the universe." }],
          },
        ]}
      />,
    );
    expect(container.textContent).toBe("In a Venn diagram (भेन-चित्र), U is the universe.");
    expect([...container.querySelectorAll("strong")].map((s) => s.textContent)).toEqual([
      "Venn diagram",
      "U",
    ]);
  });

  it("lets the keyboard reach a display formula only while it is too wide and scrolls (WCAG 2.1.1)", () => {
    const widths = (scroll: number, client: number) => {
      Object.defineProperty(HTMLElement.prototype, "scrollWidth", { configurable: true, get: () => scroll });
      Object.defineProperty(HTMLElement.prototype, "clientWidth", { configurable: true, get: () => client });
    };
    try {
      widths(900, 360);
      const wide = render(<BlocksView locale="en" blocks={[{ type: "math", latex: "a+b+c" }]} />);
      expect(wide.container.querySelector(".el-math--display")?.getAttribute("tabindex")).toBe("0");
      wide.unmount();
      widths(300, 360);
      const fits = render(<BlocksView locale="en" blocks={[{ type: "math", latex: "a+b" }]} />);
      expect(fits.container.querySelector(".el-math--display")?.hasAttribute("tabindex")).toBe(false);
    } finally {
      // Back to jsdom's own (zero) sizes for the other tests.
      delete (HTMLElement.prototype as unknown as Record<string, unknown>).scrollWidth;
      delete (HTMLElement.prototype as unknown as Record<string, unknown>).clientWidth;
    }
  });

  it("never turns LaTeX into raw HTML", () => {
    const { container } = render(
      <BlocksView
        locale="en"
        blocks={[{ type: "math", latex: "\\htmlClass{x}{<img src=x onerror=alert(1)>}" }]}
      />,
    );
    expect(container.querySelector("img")).toBeNull();
  });

  it("renders callouts with a localized label and worked steps", () => {
    const { getByText } = render(
      <BlocksView
        locale="en"
        blocks={[
          {
            type: "callout",
            variant: "commonMistake",
            blocks: [{ type: "paragraph", inlines: [{ t: "text", v: "Units!" }] }],
          },
          {
            type: "workedStep",
            n: 1,
            blocks: [{ type: "paragraph", inlines: [{ t: "text", v: "Write the formula" }] }],
          },
        ]}
      />,
    );
    expect(getByText("Common mistake")).toBeTruthy();
    expect(getByText("Write the formula")).toBeTruthy();
  });

  it("numbers worked steps in the content language", () => {
    const step = { type: "workedStep" as const, n: 12, blocks: [] };
    const ne = render(<BlocksView locale="ne" blocks={[step]} />);
    expect(ne.container.querySelector(".el-step__n")?.textContent).toBe("१२");
    const en = render(<BlocksView locale="en" blocks={[step]} />);
    expect(en.container.querySelector(".el-step__n")?.textContent).toBe("12");
  });

  it("renders images responsively with reserved space and the media origin", () => {
    const id = "0190d6c4-1d1f-7000-8000-000000000001";
    const { container } = render(
      <BlocksView
        locale="en"
        options={{ mediaBaseUrl: "https://api.example.com" }}
        blocks={[{ type: "image", assetId: id, alt: "Venn diagram of A and B", width: 600, height: 400 }]}
      />,
    );
    const img = container.querySelector("img");
    expect(img?.getAttribute("alt")).toBe("Venn diagram of A and B");
    expect(img?.getAttribute("width")).toBe("600");
    expect(img?.getAttribute("loading")).toBe("lazy");
    expect(img?.getAttribute("src")).toBe(`https://api.example.com/v1/media/images/${id}/960.webp`);
    expect(img?.getAttribute("srcset")).toBe(
      `https://api.example.com/v1/media/images/${id}/480.webp 480w, https://api.example.com/v1/media/images/${id}/960.webp 600w`,
    );
  });

  it("keeps short inline maths on one line and lets long formulas wrap", () => {
    const { container } = render(
      <BlocksView
        locale="en"
        blocks={[
          {
            type: "paragraph",
            inlines: [
              { t: "math", v: "n(A\\cap B)" },
              { t: "math", v: "n_o(F)=n(F)-n(F\\cap C)=35-12=23" },
            ],
          },
        ]}
      />,
    );
    const spans = container.querySelectorAll(".el-math");
    expect(spans[0]?.classList.contains("el-math--nowrap")).toBe(true);
    expect(spans[1]?.classList.contains("el-math--nowrap")).toBe(false);
  });

  it("renders table blocks with headers, rows, inline maths, and optional caption", () => {
    const { container, getByText } = render(
      <BlocksView
        locale="en"
        blocks={[
          {
            type: "table",
            headers: [[{ t: "text", v: "Angle" }], [{ t: "math", v: "\\sin\\theta" }]],
            rows: [[[{ t: "math", v: "30^\\circ" }], [{ t: "math", v: "\\frac{1}{2}" }]]],
            caption: [{ t: "text", v: "Trigonometric ratios" }],
          },
        ]}
      />,
    );
    expect(container.querySelectorAll("thead th")).toHaveLength(2);
    expect(container.querySelectorAll("tbody td")).toHaveLength(2);
    expect(container.querySelectorAll(".katex")).toHaveLength(3);
    expect(getByText("Trigonometric ratios")).toBeTruthy();
  });

  it("shows an accessible localized placeholder when an offline image fails to load", () => {
    const id = "0190d6c4-1d1f-7000-8000-000000000002";
    const { container, getByRole, getByText } = render(
      <BlocksView
        locale="en"
        blocks={[
          {
            type: "image",
            assetId: id,
            alt: "Right triangle ABC",
            caption: [{ t: "text", v: "Figure 1" }],
          },
        ]}
      />,
    );
    const img = container.querySelector("img");
    expect(img).not.toBeNull();
    if (img) fireEvent.error(img);

    expect(container.querySelector("img")).toBeNull();
    const placeholder = getByRole("img", { name: "Right triangle ABC" });
    expect(placeholder.textContent).toContain("Image unavailable offline");
    expect(getByText("Figure 1")).toBeTruthy();
  });

  it("renders formulaCard, interactive Venn diagram, quickCheck, and live explorer (D-136)", () => {
    const { container, getByRole, getByText, queryByText } = render(
      <BlocksView
        locale="en"
        blocks={[
          {
            type: "formulaCard",
            title: "Ohm's Law",
            latex: "V = IR",
            variables: [{ symbol: "I", meaning: "Current in Amperes" }],
            whenToUse: "Calculating voltage, current, or resistance in a DC circuit.",
          },
          {
            type: "diagram",
            title: "Class Survey",
            spec: {
              kind: "venn2",
              aLabel: "Maths",
              bLabel: "Science",
              onlyA: "18",
              both: "12",
              onlyB: "10",
              outside: "5",
            },
          },
          {
            type: "quickCheck",
            prompt: [{ t: "text", v: "If V = 12 V and R = 4 Ω, what is I?" }],
            options: [
              { id: "a", text: [{ t: "text", v: "3 A" }] },
              { id: "b", text: [{ t: "text", v: "48 A" }] },
            ],
            correct: "a",
            hint: [{ t: "text", v: "Divide voltage by resistance." }],
            explanation: [{ t: "text", v: "I = V / R = 12 / 4 = 3 A." }],
          },
          {
            type: "explorer",
            kind: "ohmsLaw",
            title: "Ohm's Law Simulator",
            description: "Adjust V and R sliders.",
          },
        ]}
      />,
    );

    // FormulaCard
    expect(getByText("Ohm's Law")).toBeTruthy();
    expect(getByText("Current in Amperes")).toBeTruthy();

    // Interactive Venn diagram chip toggle
    const bothChip = getByRole("button", { name: /Both Maths & Science: 12/ });
    fireEvent.click(bothChip);
    expect(bothChip.getAttribute("aria-pressed")).toBe("true");

    // Interactive QuickCheck: hint toggle, wrong then retry then right
    fireEvent.click(getByRole("button", { name: "Show hint" }));
    expect(getByText("Divide voltage by resistance.")).toBeTruthy();
    fireEvent.click(getByRole("button", { name: "48 A" }));
    expect(getByText("Not quite:")).toBeTruthy();
    expect(getByText("I = V / R = 12 / 4 = 3 A.")).toBeTruthy();
    fireEvent.click(getByRole("button", { name: "Try again" }));
    expect(queryByText("Not quite:")).toBeNull();
    fireEvent.click(getByRole("button", { name: "3 A" }));
    expect(getByText("Correct!")).toBeTruthy();

    // Live Explorer slider interaction
    expect(getByText("I = V/R = 3.00 A")).toBeTruthy();
    const vSlider = container.querySelector('input[type="range"]') as HTMLInputElement;
    fireEvent.change(vSlider, { target: { value: "20" } });
    expect(getByText("I = V/R = 5.00 A")).toBeTruthy();
  });
});
